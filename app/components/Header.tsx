'use client';

import Link from "next/link";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const Header = () => {
    const pathname = usePathname();
    const isEnglish = pathname === "/en" || pathname.startsWith("/en/");
    const localizedPath = (path: string) => isEnglish ? (path === "/" ? "/en" : `/en${path}`) : path;
    const languageHref = isEnglish
        ? pathname.replace(/^\/en(?=\/|$)/, "") || "/"
        : `/en${pathname === "/" ? "" : pathname}`;
    const [navBg, setNavBg] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handler = () => setNavBg(window.scrollY >= 90);
        window.addEventListener("scroll", handler);
        return () => window.removeEventListener("scroll", handler);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
        document.body.style.overflowX = "hidden";
    }, [isMobileMenuOpen]);

    const navLinks = [
        { href: localizedPath("/"), label: isEnglish ? "HOME" : "ANA SAYFA" },
        { href: localizedPath("/about"), label: isEnglish ? "ABOUT US" : "HAKKIMIZDA" },
        { href: localizedPath("/rooms"), label: isEnglish ? "ROOMS" : "ODALARIMIZ" },
        { href: localizedPath("/tours"), label: isEnglish ? "ACTIVITIES" : "AKTİVİTELER" },
        { href: localizedPath("/gallery"), label: isEnglish ? "GALLERY" : "GALERİ" },
        { href: localizedPath("/blog"), label: "BLOG" },
        { href: localizedPath("/contact"), label: isEnglish ? "CONTACT" : "İLETİŞİM" },
    ];

    return (
        <>
            <header className={`fixed w-full z-[1000] transition-all duration-300 ${navBg ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white"}`}>
                <div className="max-w-[1440px] mx-auto px-2 lg:px-6 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link href={localizedPath("/")} className="shrink-0">
                            <span className="text-2xl md:text-3xl font-light tracking-wider text-[#1c2c34] font-cormorant">
                                yıldız otel
                            </span>
                        </Link>
                        <div className="hidden md:block h-12 w-[1px] bg-[#ab9a8b]"></div>
                    </div>

                    <nav
                        aria-label={isEnglish ? "Main navigation" : "Ana gezinme"}
                        className="hidden lg:flex items-center gap-8 text-sm text-[#1c2c34] font-medium tracking-wide font-cormorant"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="hover:text-[#ab9a8b] transition-colors duration-200 relative group"
                            >
                                {link.label}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#ab9a8b] transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        ))}
                    </nav>

                    <Link
                        href={languageHref}
                        aria-label={isEnglish ? "Switch to Turkish" : "Switch to English"}
                        className="hidden md:inline-flex items-center justify-center border border-[#1c2c34] px-3 py-2 text-xs font-bold tracking-wider text-[#1c2c34] transition-colors hover:bg-[#1c2c34] hover:text-white"
                    >
                        {isEnglish ? "TR" : "EN"}
                    </Link>

                    <Link
                        href={localizedPath("/reservation")}
                        className="hidden md:flex items-center justify-center bg-[#1c2c34] hover:bg-[#ab9a8b] text-white px-8 py-2.5 text-sm font-bold tracking-wider transition-all duration-300 font-cormorant"
                    >
                        {isEnglish ? "BOOK NOW" : "REZERVASYON"}
                    </Link>

                    <button
                        type="button"
                        aria-label={isEnglish ? "Open menu" : "Menüyü aç"}
                        aria-expanded={isMobileMenuOpen}
                        onClick={() => setIsMobileMenuOpen(true)}
                        className="lg:hidden text-[#1c2c34] hover:text-[#ab9a8b] text-3xl cursor-pointer"
                    >
                        ☰
                    </button>
                </div>
            </header>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.6 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black backdrop-blur-sm z-[1100]"
                            onClick={() => setIsMobileMenuOpen(false)}
                        />

                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "tween", duration: 0.3 }}
                            className="fixed inset-0 max-w-[280px] w-full bg-white shadow-xl z-[1200] p-6 flex flex-col overflow-y-auto"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <span className="text-xl font-light text-[#1c2c34] font-cormorant">yıldız otel</span>
                                <button
                                    type="button"
                                    aria-label={isEnglish ? "Close menu" : "Menüyü kapat"}
                                    className="text-[#1c2c34] text-2xl hover:text-[#ab9a8b] cursor-pointer"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <nav
                                aria-label={isEnglish ? "Mobile navigation" : "Mobil gezinme"}
                                className="flex flex-col gap-5 text-sm text-[#1c2c34] font-medium mb-8 font-cormorant"
                            >
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="hover:text-[#ab9a8b] transition-colors border-b border-gray-100 pb-3"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </nav>

                            <Link
                                href={languageHref}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="mb-5 border border-[#1c2c34] px-4 py-3 text-center text-sm font-bold tracking-wider text-[#1c2c34]"
                            >
                                {isEnglish ? "Türkçe" : "English"}
                            </Link>

                            <Link
                                href={localizedPath("/reservation")}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="w-full bg-[#1c2c34] hover:bg-[#ab9a8b] text-white text-center py-3 text-sm font-bold tracking-wider transition-all duration-300 font-cormorant"
                            >
                                {isEnglish ? "Book Now" : "Rezervasyon"}
                            </Link>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Header;