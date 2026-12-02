'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function LoadingScreen({ overlay = false }: { overlay?: boolean }) {
    return (
        <div className={`min-h-screen ${overlay ? 'fixed inset-0 z-[2000]' : 'relative'} flex items-center justify-center bg-[#f7f5f2] overflow-hidden`}>
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#ab9a8b]/15 blur-3xl" />
                <div className="absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-[#1c2c34]/5 blur-3xl" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="relative flex flex-col items-center"
                style={{ position: "relative" }}
            >
                <div className="relative flex h-36 w-36 items-center justify-center">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}
                        className="absolute inset-0 rounded-full border border-[#ab9a8b]/20 border-t-[#ab9a8b]/70"
                    />

                    <motion.div
                        animate={{ scale: [1, 1.025, 1] }}
                        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                        className="relative h-28 w-28 rounded-full bg-white/85 backdrop-blur-md shadow-[0_12px_36px_rgba(28,44,52,0.08)] flex items-center justify-center"
                    >
                        <Image
                            src="/images/yildizotelMavi.png"
                            alt="Yıldız Otel"
                            fill
                            sizes="112px"
                            className="object-contain p-3 rounded-full"
                            priority
                        />
                    </motion.div>
                </div>

                <motion.p
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
                    className="mt-7 font-playfair text-sm tracking-[0.38em] uppercase text-[#1c2c34]/85"
                >
                    YILDIZ OTEL
                </motion.p>

                <div className="mt-5 h-px w-32 overflow-hidden bg-[#1c2c34]/10">
                    <motion.div
                        className="h-full w-1/3 bg-[#ab9a8b]"
                        animate={{ x: ['-100%', '300%'] }}
                        transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
                    />
                </div>
            </motion.div>
        </div>
    );
}
