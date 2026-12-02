'use client'

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { FaComments, FaInstagram, FaPhoneAlt, FaTimes, FaWhatsapp } from "react-icons/fa";

const contactActions = [
    {
        label: "WhatsApp",
        href: "https://wa.me/905325645277",
        icon: <FaWhatsapp size={22} />,
        className: "bg-[#25D366]",
        external: true,
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com/urgupyildizhotel/",
        icon: <FaInstagram size={22} />,
        className: "bg-[#d62976]",
        external: true,
    },
    {
        label: "Telefon",
        href: "tel:+905325645277",
        icon: <FaPhoneAlt size={20} />,
        className: "bg-[#ab9a8b]",
        external: false,
    },
];

const ScrollToTop = () => {
    const pathname = usePathname();
    const isEnglish = pathname === "/en" || pathname.startsWith("/en/");
    const [isOpen, setIsOpen] = useState(false);
    const [footerOffset, setFooterOffset] = useState(0);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const footerStrip = document.getElementById("footer-legal-strip");
        if (!footerStrip) return;

        const updateFooterOffset = () => {
            const bounds = footerStrip.getBoundingClientRect();
            const buttonTop = window.innerHeight - 84;
            const buttonBottom = window.innerHeight - 20;
            const overlapsButton =
                bounds.top < buttonBottom && bounds.bottom > buttonTop;
            const nextOffset = overlapsButton ? Math.ceil(bounds.height) : 0;
            setFooterOffset((current) => current === nextOffset ? current : nextOffset);
        };

        window.addEventListener("scroll", updateFooterOffset, { passive: true });
        window.addEventListener("resize", updateFooterOffset);
        const observer = new ResizeObserver(updateFooterOffset);
        observer.observe(footerStrip);
        updateFooterOffset();

        return () => {
            window.removeEventListener("scroll", updateFooterOffset);
            window.removeEventListener("resize", updateFooterOffset);
            observer.disconnect();
        };
    }, [pathname]);

    useEffect(() => {
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsOpen(false);
        };

        const closeOnOutsideClick = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("keydown", closeOnEscape);
        document.addEventListener("mousedown", closeOnOutsideClick);

        return () => {
            document.removeEventListener("keydown", closeOnEscape);
            document.removeEventListener("mousedown", closeOnOutsideClick);
        };
    }, []);

    return (
        <div
            ref={menuRef}
            style={{ bottom: `${20 + footerOffset}px` }}
            className="fixed right-5 z-[1001] flex flex-col items-end"
        >
            <div
                className={`mb-4 flex flex-col items-end gap-3 transition-all duration-300 ${isOpen
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-4 opacity-0"
                    }`}
                aria-hidden={!isOpen}
            >
                {contactActions.map((action) => (
                    <a
                        key={action.label}
                        href={action.href}
                        target={action.external ? "_blank" : undefined}
                        rel={action.external ? "noopener noreferrer" : undefined}
                        aria-label={isEnglish && action.label === "Telefon" ? "Phone" : action.label}
                        tabIndex={isOpen ? 0 : -1}
                        className="flex items-center gap-3 group"
                    >
                        <span className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-[#1c2c34] shadow-lg">
                            {isEnglish && action.label === "Telefon" ? "Phone" : action.label}
                        </span>
                        <span
                            className={`flex h-14 w-14 items-center justify-center rounded-[18px] text-white shadow-lg transition-transform duration-300 group-hover:scale-105 ${action.className}`}
                        >
                            {action.icon}
                        </span>
                    </a>
                ))}
            </div>

            <button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-expanded={isOpen}
                aria-label={isEnglish
                    ? isOpen ? "Close contact menu" : "Open contact options"
                    : isOpen ? "İletişim menüsünü kapat" : "İletişim seçeneklerini aç"}
                className={`flex h-16 w-16 items-center justify-center rounded-full border-[3px] text-white shadow-xl transition-all duration-300 cursor-pointer ${isOpen
                        ? "border-white bg-[#ed4b24] ring-2 ring-[#ed4b24]"
                        : "border-[#ed4b24] bg-[#1c2c34] hover:scale-105"
                    }`}
            >
                {isOpen ? <FaTimes size={22} /> : <FaComments size={24} />}
            </button>
        </div>
    );
};

export default ScrollToTop;
