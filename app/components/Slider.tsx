'use client';

import { useEffect, useRef, useState } from "react";
import { enHomeContent } from "../data/enHomeContent";

const slides = [
    {
        image: "/images/otelBahce/yenigorsel3.webp",
        alt: "Yıldız Otel'e Hoşgeldiniz",
    },
    {
        image: "/images/otelBahce/resim7.webp",
        alt: "Yıldız Otel'e Hoşgeldiniz",
    },
    {
        image: "/images/otelBahce/yenigorsel2.webp",
        alt: "Yıldız Otel'e Hoşgeldiniz",
    },
];

const Slider = ({ locale = "tr" }: { locale?: "tr" | "en" }) => {
    const [current, setCurrent] = useState(0);
    const touchStart = useRef<{ x: number; y: number } | null>(null);
    const prefersReducedMotion = typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    useEffect(() => {
        if (prefersReducedMotion) return;

        const interval = setInterval(() => {
            setCurrent(prev => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 6000);
        return () => clearInterval(interval);
    }, [prefersReducedMotion]);

    return (
        <section
            aria-label={locale === "en" ? enHomeContent.hero.ariaLabel : "Tanıtım Slaytları"}
            className="relative h-screen w-full bg-white flex items-center justify-center"
        >
            <div
                className="relative w-full h-full overflow-hidden touch-pan-y"
                onTouchStart={(event) => {
                    const touch = event.touches[0];
                    touchStart.current = { x: touch.clientX, y: touch.clientY };
                }}
                onTouchEnd={(event) => {
                    const start = touchStart.current;
                    touchStart.current = null;
                    if (!start) return;

                    const touch = event.changedTouches[0];
                    const deltaX = touch.clientX - start.x;
                    const deltaY = touch.clientY - start.y;
                    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

                    setCurrent((prev) => (prev + (deltaX < 0 ? 1 : -1) + slides.length) % slides.length);
                }}
                onTouchCancel={() => {
                    touchStart.current = null;
                }}
            >
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        role="group"
                        aria-roledescription={locale === "en" ? "slide" : "slayt"}
                        aria-label={locale === "en" ? "Welcome to Yıldız Hotel Cappadocia" : slide.alt}
                        aria-hidden={index !== current}
                        data-critical-image-src={index === current ? slide.image : undefined}
                        className={`home-slider-slide absolute w-full h-full bg-cover bg-center transition-opacity duration-1000 ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"
                            }`}
                        style={{ backgroundImage: `url(${slide.image})` }}
                    >
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                        {index === current && (
                            <div className="absolute bottom-0 left-0 px-4 md:px-8 lg:px-12 pb-20 md:pb-12">
                                <div className="text-center md:text-left text-white max-w-2xl">
                                    {locale === "en" ? (
                                        <>
                                            <h1 className="text-2xl md:text-5xl lg:text-6xl font-light tracking-wider mb-2 leading-tight font-cormorant">
                                                {enHomeContent.hero.title}
                                            </h1>
                                            <h2 className="text-lg md:text-3xl lg:text-4xl font-light tracking-wider leading-tight font-cormorant">
                                                {enHomeContent.hero.subtitle}
                                            </h2>
                                        </>
                                    ) : (
                                        <>
                                            <h1 className="text-2xl md:text-5xl lg:text-6xl font-light tracking-wider mb-2 leading-tight font-cormorant">
                                                YILDIZ OTEL&apos;E
                                            </h1>
                                            <h2 className="text-lg md:text-3xl lg:text-4xl font-light tracking-wider leading-tight font-cormorant">
                                                Hoş Geldiniz
                                            </h2>
                                        </>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                ))}

                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            type="button"
                            onClick={() => setCurrent(index)}
                            aria-pressed={index === current}
                            aria-label={locale === "en" ? enHomeContent.hero.slideLabel(index) : `Slayt ${index + 1}'e git`}
                            className="flex h-11 w-12 items-center justify-center"
                        >
                            <span
                                className={`h-1.5 rounded-full transition-all duration-300 ${index === current ? "bg-[#ab9a8b] w-12" : "bg-white/60 w-8"
                                    }`}
                            />
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Slider;