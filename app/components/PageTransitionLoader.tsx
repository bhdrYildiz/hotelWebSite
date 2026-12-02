'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import LoadingScreen from './LoadingScreen';

const MAX_LOADING_TIME_MS = 8000;

const waitForImage = (image: HTMLImageElement) =>
    new Promise<void>((resolve, reject) => {
        const cleanup = () => {
            image.removeEventListener('load', handleLoad);
            image.removeEventListener('error', handleError);
        };
        const handleLoad = () => {
            cleanup();
            if (!image.naturalWidth) {
                reject(new Error(`Critical image failed to load: ${image.currentSrc || image.src}`));
                return;
            }
            void image.decode().then(resolve, reject);
        };
        const handleError = () => {
            cleanup();
            reject(new Error(`Critical image failed to load: ${image.currentSrc || image.src}`));
        };

        if (image.complete) {
            handleLoad();
            return;
        }

        image.addEventListener('load', handleLoad, { once: true });
        image.addEventListener('error', handleError, { once: true });
    });

const getCriticalImages = () => {
    const images = Array.from(
        document.querySelectorAll<HTMLImageElement>('img[data-critical-image]'),
    );
    const backgrounds = Array.from(
        document.querySelectorAll<HTMLElement>('[data-critical-image-src]'),
    ).flatMap((element) => {
        const src = element.dataset.criticalImageSrc;
        if (!src) return [];

        const image = new window.Image();
        image.src = src;
        return [image];
    });

    return [...images, ...backgrounds];
};

export default function PageTransitionLoader() {
    const pathname = usePathname();
    const [isLoading, setIsLoading] = useState(true);
    const isPending = useRef(false);
    const previousPathname = useRef(pathname);
    const requestId = useRef(0);
    const timeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);
    const imageObserver = useRef<MutationObserver | null>(null);

    const finishLoading = useCallback((id: number) => {
        if (requestId.current !== id) return;
        isPending.current = false;
        imageObserver.current?.disconnect();
        imageObserver.current = null;
        if (timeoutId.current) clearTimeout(timeoutId.current);
        timeoutId.current = null;
        setIsLoading(false);
    }, []);

    const startLoading = useCallback(() => {
        imageObserver.current?.disconnect();
        imageObserver.current = null;
        requestId.current += 1;
        const id = requestId.current;
        isPending.current = true;
        setIsLoading(true);
        if (timeoutId.current) clearTimeout(timeoutId.current);
        timeoutId.current = setTimeout(
            () => finishLoading(id),
            MAX_LOADING_TIME_MS,
        );
        return id;
    }, [finishLoading]);

    useEffect(() => {
        const handleClick = (event: MouseEvent) => {
            if (
                event.defaultPrevented ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
            ) {
                return;
            }

            const target = event.target;
            if (!(target instanceof Element)) return;

            const anchor = target.closest('a');
            if (
                !anchor ||
                anchor.hasAttribute('download') ||
                (anchor.target && anchor.target !== '_self')
            ) {
                return;
            }

            const destination = new URL(anchor.href, window.location.href);
            if (
                destination.origin !== window.location.origin ||
                destination.pathname === window.location.pathname
            ) {
                return;
            }

            startLoading();
        };

        const handlePopState = () => {
            if (window.location.pathname !== previousPathname.current) {
                startLoading();
            }
        };

        document.addEventListener('click', handleClick, true);
        window.addEventListener('popstate', handlePopState);

        return () => {
            document.removeEventListener('click', handleClick, true);
            window.removeEventListener('popstate', handlePopState);
        };
    }, [startLoading]);

    useEffect(() => {
        const pathnameChanged = previousPathname.current !== pathname;
        if (pathnameChanged) {
            previousPathname.current = pathname;
        }

        const id = pathnameChanged || !isPending.current
            ? startLoading()
            : requestId.current;
        let cancelled = false;
        let observer: MutationObserver | null = null;

        const finishWhenReady = () => {
            if (cancelled || requestId.current !== id || !isPending.current) return true;
            if (document.querySelector('[data-route-fallback]')) return false;

            const images = getCriticalImages();
            if (!images.length) {
                finishLoading(id);
                return true;
            }

            observer?.disconnect();
            if (imageObserver.current === observer) imageObserver.current = null;

            void Promise.all(images.map(waitForImage))
                .then(() => finishLoading(id))
                .catch((error: unknown) => {
                    console.error('Could not load a critical page image.', error);
                    finishLoading(id);
                });
            return true;
        };

        const frameId = window.requestAnimationFrame(() => {
            if (finishWhenReady()) return;

            observer = new MutationObserver(finishWhenReady);
            imageObserver.current = observer;
            observer.observe(document.body, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeFilter: [
                    'data-route-fallback',
                    'data-critical-image',
                    'data-critical-image-src',
                ],
            });
            finishWhenReady();
        });

        return () => {
            cancelled = true;
            window.cancelAnimationFrame(frameId);
            observer?.disconnect();
            if (imageObserver.current === observer) imageObserver.current = null;
        };
    }, [pathname, startLoading, finishLoading]);

    useEffect(
        () => () => {
            if (timeoutId.current) clearTimeout(timeoutId.current);
        },
        [],
    );

    return isLoading ? <LoadingScreen overlay /> : null;
}
