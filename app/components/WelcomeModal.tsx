"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const WELCOME_SEEN_KEY = "yildiz-welcome-seen";

export default function WelcomeModal() {
    const pathname = usePathname();
    const isEnglish = pathname === "/en" || pathname.startsWith("/en/");
    const [isOpen, setIsOpen] = useState(false);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const dialogRef = useRef<HTMLElement>(null);

    useEffect(() => {
        try {
            if (window.localStorage.getItem(WELCOME_SEEN_KEY)) return;
            window.localStorage.setItem(WELCOME_SEEN_KEY, "true");
            setIsOpen(true);
        } catch (error) {
            console.error("Could not persist the welcome modal visit.", error);
            setIsOpen(true);
        }
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsOpen(false);
                return;
            }

            if (event.key !== "Tab") return;
            const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
                'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
            );
            if (!focusableElements?.length) return;

            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];
            if (event.shiftKey && document.activeElement === firstElement) {
                event.preventDefault();
                lastElement.focus();
            } else if (!event.shiftKey && document.activeElement === lastElement) {
                event.preventDefault();
                firstElement.focus();
            }
        };

        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[1200] flex items-center justify-center overflow-y-auto bg-[#10191e]/70 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) setIsOpen(false);
            }}
        >
            <section
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="welcome-modal-title"
                aria-describedby="welcome-modal-description"
                className="relative my-auto w-full max-w-xl overflow-hidden bg-[#f7f5f2] shadow-[0_24px_80px_rgba(0,0,0,0.28)]"
            >
                <div className="relative h-44 sm:h-56">
                    <Image
                        src="/images/otelBahce/resim12.jpeg"
                        alt={isEnglish ? "Yıldız Hotel Cappadocia" : "Yıldız Otel Kapadokya"}
                        fill
                        priority
                        sizes="(max-width: 640px) 100vw, 576px"
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1c2c34]/75 via-[#1c2c34]/15 to-transparent" />
                    <p className="absolute bottom-5 left-6 text-sm tracking-[0.3em] text-white sm:left-8">
                        YILDIZ OTEL
                    </p>
                    <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={() => setIsOpen(false)}
                        aria-label={isEnglish ? "Close welcome message" : "Karşılama mesajını kapat"}
                        className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/50 bg-black/20 text-white transition hover:bg-black/40"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="px-6 py-7 text-center sm:px-10 sm:py-9">
                    <p className="text-xs tracking-[0.28em] text-[#ab9a8b]">
                        {isEnglish ? "WELCOME TO CAPPADOCIA" : "KAPADOKYA’YA HOŞ GELDİNİZ"}
                    </p>
                    <h2
                        id="welcome-modal-title"
                        className="mt-3 font-playfair text-2xl text-[#1c2c34] sm:text-3xl"
                    >
                        {isEnglish ? "Yıldız Hotel Cappadocia" : "Yıldız Otel Kapadokya"}
                    </h2>
                    <p
                        id="welcome-modal-description"
                        className="mt-4 text-base leading-relaxed text-[#1c2c34]/80"
                    >
                        {isEnglish
                            ? "Get up to 30% off when you book directly."
                            : "Doğrudan rezervasyonlarda %30’a kadar indirim."}
                    </p>
                    <p className="mt-2 text-sm text-[#1c2c34]/65">
                        {isEnglish
                            ? "Call us or contact us on WhatsApp to make your reservation."
                            : "Rezervasyon için bizi arayın veya WhatsApp’tan ulaşın."}
                    </p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        <a
                            href="tel:+903843414610"
                            className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#1c2c34] px-4 py-3 text-sm text-white transition hover:bg-[#ab9a8b]"
                        >
                            <Phone className="h-4 w-4 shrink-0" />
                            <span>
                                {isEnglish ? "Call" : "Ara"} · 0 (384) 341 46 10
                            </span>
                        </a>
                        <a
                            href="https://wa.me/905325645277"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-12 items-center justify-center gap-2 border border-[#1c2c34]/25 px-4 py-3 text-sm text-[#1c2c34] transition hover:border-[#ab9a8b] hover:bg-white"
                        >
                            <FaWhatsapp className="h-4 w-4 shrink-0" />
                            <span>
                                {isEnglish ? "WhatsApp" : "WhatsApp"} · +90 532 564 52 77
                            </span>
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
