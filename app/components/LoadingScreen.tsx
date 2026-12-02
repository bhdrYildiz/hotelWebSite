'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function LoadingScreen({ overlay = false }: { overlay?: boolean }) {
    return (
        <div
            data-route-fallback={!overlay ? '' : undefined}
            className={`min-h-screen ${overlay ? 'fixed inset-0 z-[2000]' : 'relative'} flex items-center justify-center overflow-hidden bg-[#1c2c34]`}
        >
            <Image
                src="/images/otelBahce/resim6.webp"
                alt=""
                fill
                sizes="100vw"
                quality={60}
                className="object-cover"
                priority
            />
            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        'radial-gradient(ellipse at center, rgba(199,167,123,0.14), transparent 52%), linear-gradient(135deg, rgba(28,44,52,0.76), rgba(23,36,43,0.82))',
                }}
            />
            <div className="pointer-events-none absolute inset-5 border border-[#ab9a8b]/15 md:inset-8" />

            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="relative flex flex-col items-center"
            >
                <div className="relative flex h-52 w-52 items-center justify-center">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
                        className="absolute inset-0 rounded-full border border-[#ab9a8b]/20 border-t-[#c7a77b]/90"
                    />

                    <div className="absolute inset-3 rounded-full border border-white/10" />

                    <div className="relative h-40 w-40 overflow-hidden rounded-full shadow-[0_0_60px_rgba(199,167,123,0.12)]">
                        <Image
                            src="/images/yildizotelMavi.png"
                            alt="Yıldız Otel"
                            fill
                            sizes="160px"
                            className="object-contain"
                            priority
                        />
                    </div>
                </div>

                <motion.p
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                    className="mt-8 font-playfair text-sm tracking-[0.42em] uppercase text-[#e8d8c1]"
                >
                    YILDIZ OTEL
                </motion.p>

                <div className="mt-6 h-px w-40 overflow-hidden bg-white/15">
                    <motion.div
                        className="h-full w-1/3 bg-[#c7a77b]"
                        animate={{ x: ['-110%', '310%'] }}
                        transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
                    />
                </div>
            </motion.div>
        </div>
    );
}
