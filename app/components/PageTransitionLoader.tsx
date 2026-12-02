'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import LoadingScreen from './LoadingScreen';

const MAX_LOADING_TIME_MS = 8000;

export default function PageTransitionLoader() {
    const pathname = usePathname();
    const [isLoading, setIsLoading] = useState(true);
    const isPending = useRef(false);
    const previousPathname = useRef(pathname);
    const requestId = useRef(0);
    const timeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);

    const finishLoading = useCallback((id: number) => {
        if (requestId.current !== id) return;
        isPending.current = false;
        if (timeoutId.current) clearTimeout(timeoutId.current);
        timeoutId.current = null;
        setIsLoading(false);
    }, []);

    const startLoading = useCallback(() => {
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
        if (previousPathname.current !== pathname) {
            previousPathname.current = pathname;
            if (!isPending.current) startLoading();
        }

        const id =
            isPending.current && timeoutId.current
                ? requestId.current
                : startLoading();
        const frameId = window.requestAnimationFrame(() => finishLoading(id));
        return () => window.cancelAnimationFrame(frameId);
    }, [pathname, startLoading, finishLoading]);

    useEffect(
        () => () => {
            if (timeoutId.current) clearTimeout(timeoutId.current);
        },
        [],
    );

    return isLoading ? <LoadingScreen overlay /> : null;
}
