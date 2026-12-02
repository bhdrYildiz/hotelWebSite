'use client';

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { FaArrowRight, FaArrowLeft, FaBed, FaUsers, FaStar, FaWifi } from "react-icons/fa";
import Link from "next/link";
import { motion } from "framer-motion";
import { rooms } from '../data/rooms';
import type { Swiper as SwiperType } from 'swiper';
import { enHomeContent } from "../data/enHomeContent";

const RoomsSection = ({ locale = "tr" }: { locale?: "tr" | "en" }) => {
    const [activeRoom, setActiveRoom] = useState(0);
    const [swiperInstance] = useState<SwiperType | null>(null);
    const imageSwiper = useRef<SwiperType | null>(null);
    const arrowTouchStart = useRef<{ x: number; y: number } | null>(null);
    const suppressArrowClickUntil = useRef(0);
    const activeRoomData = rooms[activeRoom];
    const englishRoom = locale === "en"
        ? enHomeContent.rooms.detailsByRoom[activeRoomData.id as keyof typeof enHomeContent.rooms.detailsByRoom]
        : undefined;
    const roomName = englishRoom?.name ?? activeRoomData.name;
    const roomDescription = englishRoom?.description ?? activeRoomData.description;
    const roomFeatures = englishRoom?.features ?? activeRoomData.features;
    const handleArrowTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
        const target = event.target;
        if (!(target instanceof Element) || !target.closest(".room-image-nav-prev, .room-image-nav-next")) {
            arrowTouchStart.current = null;
            return;
        }

        const touch = event.touches[0];
        arrowTouchStart.current = { x: touch.clientX, y: touch.clientY };
        suppressArrowClickUntil.current = 0;
    };
    const handleArrowTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
        const start = arrowTouchStart.current;
        arrowTouchStart.current = null;
        if (!start) return;

        const touch = event.changedTouches[0];
        const deltaX = touch.clientX - start.x;
        const deltaY = touch.clientY - start.y;
        if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

        if (deltaX < 0) {
            imageSwiper.current?.slideNext();
        } else {
            imageSwiper.current?.slidePrev();
        }

        suppressArrowClickUntil.current = Date.now() + 500;
    };
    const handleImageArrowClick = (direction: "prev" | "next") => {
        if (Date.now() < suppressArrowClickUntil.current) {
            suppressArrowClickUntil.current = 0;
            return;
        }

        if (direction === "prev") {
            imageSwiper.current?.slidePrev();
        } else {
            imageSwiper.current?.slideNext();
        }
    };

    return (
        <section className="relative bg-white py-20 font-cormorant overflow-x-hidden" id="rooms">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#1c2c34] mb-2 uppercase tracking-wide">
                                {locale === "en" ? enHomeContent.rooms.heading : "Odalarımızı Keşfedin"}
                            </h2>
                            <p className="text-lg text-gray-600 max-w-xl">
                                {locale === "en"
                                    ? enHomeContent.rooms.description
                                    : "Odalarımızın detaylarını keşfedin ve hizmetlerimizi deneyimleyin."}
                            </p>
                        </div>


                        <div className="flex items-center gap-3">
                            <span className="text-sm text-gray-500 mr-2 hidden lg:block">
                                {locale === "en"
                                    ? enHomeContent.rooms.count(rooms.length)
                                    : `Odalarımız (${rooms.length} oda)`}
                            </span>
                            <div className="flex gap-2 overflow-x-auto max-w-full pr-2 [-webkit-overflow-scrolling:touch]">
                                {rooms.slice(0, 7).map((room, index) => (
                                    <button
                                        key={room.id}
                                        type="button"
                                        aria-label={`${room.name} odasını seç`}
                                        aria-pressed={activeRoom === index}
                                        onClick={() => {
                                            setActiveRoom(index);
                                            swiperInstance?.slideTo(index);
                                        }}
                                        className={`w-12 h-12 flex items-center justify-center text-sm font-medium transition-all duration-300 ${activeRoom === index
                                            ? 'bg-[#ab9a8b] text-white'
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                            }`}
                                    >
                                        {room.idName}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>


                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="grid lg:grid-cols-[1.3fr_1fr] gap-0 min-h-[600px]"
                >

                    <div className="bg-[#1c2c34] p-8 lg:p-16 flex flex-col justify-center order-2 lg:order-1 relative z-10 overflow-hidden">
                        <motion.div
                            key={activeRoom}
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            className="max-w-xl"
                        >

                            <h3 className="text-3xl lg:text-4xl font-light text-white mb-8 uppercase tracking-wider">
                                {roomName}
                            </h3>

                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-8 text-white">
                                <div className="min-w-0">
                                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
                                        {locale === "en" ? enHomeContent.rooms.roomNumber : "Oda No"}
                                    </p>
                                    <p className="text-2xl font-light">{activeRoomData.idName}</p>
                                </div>

                                <div className="min-w-0 sm:border-l sm:border-gray-600 sm:pl-6">
                                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
                                        {locale === "en" ? enHomeContent.rooms.area : "Alan"}
                                    </p>
                                    <p className="text-2xl font-light">{activeRoomData.size}</p>
                                </div>

                                <div className="min-w-0 sm:border-l sm:border-gray-600 sm:pl-6">
                                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
                                        {locale === "en" ? enHomeContent.rooms.capacity : "Kapasite"}
                                    </p>
                                    <p className="text-2xl font-light">{activeRoomData.capacity}</p>
                                </div>
                            </div>

                            <p className="text-gray-300 leading-relaxed mb-8 text-base">
                                {roomDescription}
                            </p>


                            <div className="space-y-4 mb-10">
                                <div className="flex items-start gap-4 text-gray-300">
                                    <FaBed className="text-[#ab9a8b] mt-1 flex-shrink-0" size={18} />
                                    <div>
                                        <p className="text-sm uppercase tracking-wider text-gray-400 mb-1">
                                            {locale === "en" ? enHomeContent.rooms.bed : "Yatak:"}
                                        </p>
                                        <p className="text-base">
                                            {locale === "en" ? enHomeContent.rooms.kingBed : "King Size Yatak"}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 text-gray-300">
                                    <FaUsers className="text-[#ab9a8b] mt-1 flex-shrink-0" size={18} />
                                    <div>
                                        <p className="text-sm uppercase tracking-wider text-gray-400 mb-1">
                                            {locale === "en" ? enHomeContent.rooms.guestCapacity : "Kapasite:"}
                                        </p>
                                        <p className="text-base">
                                            {activeRoomData.capacity} {locale === "en" ? enHomeContent.rooms.guestUnit : "Kişi"}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 text-gray-300">
                                    <FaStar className="text-[#ab9a8b] mt-1 flex-shrink-0" size={18} />
                                    <div>
                                        <p className="text-sm uppercase tracking-wider text-gray-400 mb-1">
                                            {locale === "en" ? enHomeContent.rooms.features : "Özellik:"}
                                        </p>
                                        <p className="text-base">{roomFeatures.join(", ")}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 text-gray-300">
                                    <FaWifi className="text-[#ab9a8b] mt-1 flex-shrink-0" size={18} />
                                    <div>
                                        <p className="text-sm uppercase tracking-wider text-gray-400 mb-1">
                                            {locale === "en" ? enHomeContent.rooms.services : "Hizmet:"}
                                        </p>
                                        <p className="text-base">
                                            {locale === "en"
                                                ? enHomeContent.rooms.servicesDescription
                                                : "Açık Büfe Kahvaltı, Ücretsiz Otopark, Ücretsiz WiFi"}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <Link
                                href={locale === "en" ? `/en/rooms/${activeRoomData.id}` : `/rooms/${activeRoomData.id}`}
                                className="inline-flex items-center justify-center bg-white hover:bg-[#ab9a8b] text-[#1c2c34] hover:text-white px-10 py-4 text-sm font-bold uppercase tracking-widest transition-all duration-300"
                                prefetch={false}
                            >
                                {locale === "en" ? enHomeContent.rooms.details : "Oda Detayları"}
                            </Link>
                        </motion.div>
                    </div>


                    <div className="relative bg-white order-1 lg:order-2 min-h-[360px] lg:min-h-[600px] p-4 sm:p-6 lg:p-12 flex items-center justify-center overflow-hidden">
                        <div className="relative w-full h-full flex items-center justify-center">

                            <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-3rem)] h-[calc(100%-3rem)] border-2 border-[#ab9a8b] z-0 pointer-events-none"></div>

                            <div
                                className="group relative w-full h-full max-w-[500px] max-h-[450px] z-10"
                                onTouchStartCapture={handleArrowTouchStart}
                                onTouchEndCapture={handleArrowTouchEnd}
                                onTouchCancelCapture={() => {
                                    arrowTouchStart.current = null;
                                }}
                            >
                                <Swiper
                                    key={activeRoom}
                                    onSwiper={(swiper) => {
                                        imageSwiper.current = swiper;
                                    }}
                                    speed={250}
                                    className="w-full h-[320px] sm:h-[420px] lg:h-[450px]"
                                >

                                    {rooms[activeRoom].images.map((image, imgIndex) => (
                                        <SwiperSlide key={imgIndex} className="h-full">
                                            <div className="relative w-full h-full overflow-hidden">
                                                <Image
                                                    src={image}
                                                    alt={locale === "en"
                                                        ? enHomeContent.rooms.imageAlt(roomName, imgIndex)
                                                        : `${activeRoomData.name} - Görsel ${imgIndex + 1}`}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, (max-width: 1400px) 90vw, 1400px"
                                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                                />

                                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                                <button
                                    type="button"
                                    onClick={() => handleImageArrowClick("prev")}
                                    aria-label={locale === "en" ? "Previous room image" : "Önceki oda görseli"}
                                    className="room-image-nav-prev absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11
bg-white hover:bg-[#ab9a8b] text-[#1c2c34] hover:text-white flex items-center justify-center
transition-all duration-300 shadow-lg opacity-100 lg:opacity-0 lg:group-hover:opacity-100">
                                    <FaArrowLeft size={14} />
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleImageArrowClick("next")}
                                    aria-label={locale === "en" ? "Next room image" : "Sonraki oda görseli"}
                                    className="room-image-nav-next absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11
bg-white hover:bg-[#ab9a8b] text-[#1c2c34] hover:text-white flex items-center justify-center
transition-all duration-300 shadow-lg opacity-100 lg:opacity-0 lg:group-hover:opacity-100">
                                    <FaArrowRight size={14} />
                                </button>

                            </div>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <Link
                        href={locale === "en" ? "/en/rooms" : "/rooms"}
                        prefetch={false}
                        className="inline-flex items-center justify-center border-2 border-[#1c2c34] text-[#1c2c34] hover:bg-[#1c2c34] hover:text-white px-12 py-4 text-sm font-medium uppercase tracking-widest transition-all duration-300"
                    >
                        {locale === "en" ? enHomeContent.rooms.allRooms : "Tüm Odaları Görüntüle"}
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default RoomsSection;