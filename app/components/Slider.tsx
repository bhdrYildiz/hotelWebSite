'use client';

import { useEffect, useState } from "react";
import { enHomeContent } from "../data/enHomeContent";

const slides = [
    {
        image: "/images/otelBahce/yenigorsel3.webp",
        alt: "Yıldız Otel&apos;e Hoşgeldiniz",
    },
    {
        image: "/images/otelBahce/resim7.webp",
        alt: "Yıldız Otel&apos;e Hoşgeldiniz",
    },
    {
        image: "/images/otelBahce/yenigorsel2.webp",
        alt: "Yıldız Otel&apos;e Hoşgeldiniz",
    },
];

const Slider = ({ locale = "tr" }: { locale?: "tr" | "en" }) => {
    const [current, setCurrent] = useState(0);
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
            <div className="relative w-full h-full overflow-hidden">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        role="group"
                        aria-roledescription={locale === "en" ? "slide" : "slayt"}
                        aria-label={locale === "en" ? "Welcome to Yıldız Hotel Cappadocia" : slide.alt}
                        aria-hidden={index !== current}
                        data-critical-image-src={index === current ? slide.image : undefined}
                        className={`absolute w-full h-full bg-cover bg-center transition-opacity duration-1000 ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"
                            }`}
                        style={{ backgroundImage: `url(${slide.image})` }}
                    >
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                        {index === current && (
                            <div className="absolute bottom-0 left-0 px-4 md:px-8 lg:px-12 pb-8 md:pb-12">
                                <div className="text-left text-white max-w-2xl">
                                    {locale === "en" ? (
                                        <>
                                            <h1 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-wider mb-2 leading-tight font-cormorant">
                                                {enHomeContent.hero.title}
                                            </h1>
                                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-wider leading-tight font-cormorant">
                                                {enHomeContent.hero.subtitle}
                                            </h2>
                                        </>
                                    ) : (
                                        <>
                                            <h1 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-wider mb-2 leading-tight font-cormorant">
                                                YILDIZ OTEL&apos;E
                                            </h1>
                                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-wider leading-tight font-cormorant">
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
                            onClick={() => setCurrent(index)}
                            className={`h-1.5 rounded-full transition-all duration-300 ${index === current ? "bg-[#ab9a8b] w-12" : "bg-white/60 w-8"
                                }`}
                            aria-label={locale === "en" ? enHomeContent.hero.slideLabel(index) : `Slayt ${index + 1}'e git`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Slider;