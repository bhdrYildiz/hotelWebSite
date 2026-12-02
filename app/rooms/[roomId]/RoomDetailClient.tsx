'use client';

import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import Image from 'next/image';
import { rooms } from '@/app/data/rooms';
import { enHomeContent } from '@/app/data/enHomeContent';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { iconMap } from '@/app/constant/iconMap';
import { Bed, ChevronUp, ChevronDown, Square } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import PageHero from '@/app/components/PageHero';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { addDays as dfAddDays, startOfDay } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import React from "react";

const turkishRoomContentById: Record<
    string,
    { name: string; description: string; heroSubtitle: string }
> = {
    "room-105": {
        name: "Özel Havuzlu King Suit 105",
        description:
            "45 m² büyüklüğündeki 105 numaralı king suitte odaya ait özel havuz bulunur. Büyük yatak, klima, Wi-Fi, akıllı TV, minibar ve oturma grubu gibi oda özelliklerini inceleyin.",
        heroSubtitle: "45 M² • ÖZEL HAVUZ",
    },
    "room-202": {
        name: "Jakuzili Oda 202",
        description:
            "40 m² büyüklüğündeki 202 numaralı odada jakuzi oda içinde yer alır. Büyük yatak, Wi-Fi, TV, banyo, minibar ve oda servisi özelliklerini inceleyin.",
        heroSubtitle: "40 M² • ODA İÇİNDE JAKUZİ",
    },
    "room-203": {
        name: "Jakuzili Oda 203",
        description:
            "35 m² büyüklüğündeki 203 numaralı odada jakuzi banyo bölümündedir. Büyük yatak, TV, banyo, minibar ve oda servisi özelliklerini inceleyin.",
        heroSubtitle: "35 M² • BANYODA JAKUZİ",
    },
};

export default function RoomDetailClient({
    roomId,
    locale = "tr",
}: {
    roomId: string;
    locale?: "tr" | "en";
}) {
    const isEnglish = locale === "en";
    const detailText = enHomeContent.rooms.detailPage;
    const room = rooms.find((room) => room.id === roomId);
    const otherRooms = rooms.filter((r) => r.id !== roomId);
    const englishRoom = isEnglish
        ? enHomeContent.rooms.detailsByRoom[roomId as keyof typeof enHomeContent.rooms.detailsByRoom]
        : undefined;
    const turkishRoomContent = isEnglish ? undefined : turkishRoomContentById[roomId];
    const roomName = englishRoom?.name ?? turkishRoomContent?.name ?? room?.name ?? "";
    const roomDescription =
        englishRoom?.description ?? turkishRoomContent?.description ?? room?.description;
    const roomFeatures = englishRoom?.features ?? room?.features;
    const [selectedImage, setSelectedImage] = useState(0);
    const [isImageLoading, setIsImageLoading] = useState(false);
    const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);
    const imageTouchStart = useRef<{ x: number; y: number } | null>(null);
    const suppressFullscreenClickUntil = useRef(0);
    const [adults, setAdults] = useState(1);
    const [children, setChildren] = useState(1);

    const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));


    const today = startOfDay(new Date());

    const [checkInDate, setCheckInDate] = useState<Date>(today);
    const [checkOutDate, setCheckOutDate] = useState<Date>(dfAddDays(today, 1));

    type DatePickerInstance = React.ElementRef<typeof DatePicker>;

    const checkInRef = React.useRef<DatePickerInstance | null>(null);
    const checkOutRef = React.useRef<DatePickerInstance | null>(null);

    if (!room) {
        return <div className="text-center py-20 text-lg">{isEnglish ? detailText.notFound : "Oda bulunamadı."}</div>;
    }

    const whatsappMessage = isEnglish
        ? `Hello, I would like information about the ${roomName}.`
        : `Merhaba, ${roomName} hakkında bilgi almak istiyorum.`;
    const whatsappHref = `https://wa.me/905325645277?text=${encodeURIComponent(whatsappMessage)}`;

    return (
        <>
            <Header />
            <main className="font-cormorant bg-white text-[#1c2c34]">
                <PageHero
                    title={roomName}
                    subtitle={
                        isEnglish
                            ? detailText.heroSubtitle
                            : turkishRoomContent?.heroSubtitle ?? "- ODA DETAYLARINI İNCELEYİN -"
                    }
                    backgroundImage="/images/otelBahce/resim12.jpeg"
                    breadcrumbs={[
                        { label: isEnglish ? detailText.home : 'ANA SAYFA', href: isEnglish ? "/en" : "/" },
                        { label: isEnglish ? detailText.roomList : 'ODALAR', href: isEnglish ? "/en/rooms" : '/rooms' },
                    ]}
                />

                <section className="max-w-[1320px] mx-auto px-6 py-16">
                    <div className="flex flex-col lg:flex-row gap-8">
                        <div className="w-full lg:w-[60%] space-y-8">
                            <div
                                onClick={() => {
                                    if (window.innerWidth < 1024) return;
                                    if (Date.now() < suppressFullscreenClickUntil.current) {
                                        suppressFullscreenClickUntil.current = 0;
                                        return;
                                    }
                                    setFullscreenIndex(selectedImage);
                                }}
                                onTouchStart={(event) => {
                                    const touch = event.touches[0];
                                    imageTouchStart.current = { x: touch.clientX, y: touch.clientY };
                                    suppressFullscreenClickUntil.current = 0;
                                }}
                                onTouchEnd={(event) => {
                                    const start = imageTouchStart.current;
                                    imageTouchStart.current = null;
                                    if (!start) return;

                                    const touch = event.changedTouches[0];
                                    const deltaX = touch.clientX - start.x;
                                    const deltaY = touch.clientY - start.y;
                                    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

                                    setIsImageLoading(true);
                                    setSelectedImage((index) =>
                                        (index + (deltaX < 0 ? 1 : -1) + room.images.length) % room.images.length
                                    );
                                    suppressFullscreenClickUntil.current = Date.now() + 500;
                                }}
                                onTouchCancel={() => {
                                    imageTouchStart.current = null;
                                }}
                                className="relative w-full h-[320px] sm:h-[420px] lg:h-[500px] mb-4 overflow-hidden cursor-default lg:cursor-pointer group"
                            >
                                <Image
                                    key={selectedImage}
                                    src={room.images[selectedImage]}
                                    alt={roomName ?? room.name}
                                    priority
                                    data-critical-image
                                    fill
                                    className={`object-cover transition-all duration-500 ${isImageLoading ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
                                        } lg:group-hover:scale-110`}
                                    onLoadingComplete={() => setIsImageLoading(false)}
                                />
                                <div className="lg:hidden">
                                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs bg-black/40 text-white px-3 py-1 rounded-full">
                                        {selectedImage + 1} / {room.images.length}
                                    </div>
                                </div>

                                <div className="absolute inset-0 bg-black/0 lg:group-hover:bg-black/40 transition-colors duration-300"></div>
                                <div className="absolute inset-0 hidden lg:flex items-center justify-center">
                                    <div className="flex items-center justify-center transition-all duration-300 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:-translate-y-2">
                                        <span className="text-white text-5xl font-light transition-all duration-300 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 delay-100">
                                            +
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="hidden lg:grid lg:grid-cols-4 lg:gap-4 mt-4 pb-1 mb-8 lg:overflow-x-hidden">
                                {room.images.map((img, index) => (
                                    <button
                                        key={index}
                                        onClick={() => {
                                            setIsImageLoading(true);
                                            setTimeout(() => setSelectedImage(index), 50);
                                        }}
                                        className={`relative h-[84px] w-[120px] lg:w-auto lg:h-[120px] flex-shrink-0 overflow-hidden cursor-pointer transition-all duration-300 ${selectedImage === index
                                            ? 'ring-1 ring-[#1f2d34]'
                                            : 'opacity-70 hover:opacity-100 hover:scale-105'
                                            }`}
                                        aria-label={isEnglish ? detailText.imageAlt(roomName ?? room.name, index) : `Görsel ${index + 1}`}
                                    >
                                        <Image
                                            src={img}
                                            alt={isEnglish
                                                ? detailText.thumbnailAlt(roomName ?? room.name, index)
                                                : `${roomName} thumbnail ${index + 1}`}
                                            fill
                                            className="object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="w-full lg:w-[40%] space-y-8">
                            <div className="bg-[#f5f5f0] border border-gray-200 p-8">
                                <p className="text-5xl font-bold text-[#c9b896] text-center">{room.price} <span className="text-lg text-gray-600">€</span></p>
                                <p className="text-lg font-semibold text-gray-700 mb-2 text-center">
                                    {isEnglish ? detailText.priceLabel : "Çift Kişilik Fiyat"}
                                </p>
                            </div>

                            <div className="bg-white border border-gray-200 p-8">
                                <h2 className="text-2xl font-bold mb-6 text-[#1c2c34]">
                                    {isEnglish ? detailText.featuresHeading : "Özellikler:"}
                                </h2>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <Square size={24} className="text-gray-600 flex-shrink-0" />
                                        <span className="text-base text-gray-800">
                                            {isEnglish ? detailText.area : "Alan:"} {room.size}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Bed size={24} className="text-gray-600 flex-shrink-0" />
                                        <span className="text-base text-gray-800">
                                            {isEnglish ? detailText.bedType : "Yatak Tipi: King Size"}
                                        </span>
                                    </div>

                                    {room.features.map((feature, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <span className="text-gray-600 flex-shrink-0">{iconMap[feature]?.()}</span>
                                            <span className="text-base text-gray-800">
                                                {isEnglish ? roomFeatures?.[i] : feature}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-[#2c3e45] w-full py-12">
                    <div className="max-w-[1280px] mx-auto px-8 text-white">
                        <h2 className="text-3xl leading-relaxed tracking-wide font-semibold text-white">
                            {isEnglish
                                ? detailText.similarRoomHeading(roomName ?? room.name)
                                : `${roomName} sizi bekliyor !`}
                        </h2>
                        <p className="text-base text-white leading-8 tracking-wide mt-4">
                            {roomDescription}
                        </p>
                        <p className="text-sm leading-7 tracking-wide mb-8 text-white mt-6">
                            {isEnglish ? detailText.hotelInformation : <>
                                Otelimiz içerisinde 7/24 güvenlik kamerası ile korunan otopark alanımız mevcuttur.
                                Otelimiz 24 saat açık olup her hangi bir sorunuz olduğunda resepsiyonumuzda size yardımcı olabiliriz.
                                Fiyatlarımıza açık büfe kahvaltı ve KDV dahildir.
                            </>}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 mb-8 text-base tracking-wide leading-7">
                            <div>
                                <p>{isEnglish ? detailText.checkInTime : "Giriş Saati: 14:00"}</p>
                            </div>
                            <div>
                                <p>{isEnglish ? detailText.petsNotAllowed : "Evcil Hayvanlar Kabul Edilmez"}</p>
                            </div>
                            <div>
                                <p>{isEnglish ? detailText.checkOutTime : "Çıkış Saati: 11:30"}</p>
                            </div>
                            <div>
                                <p>{isEnglish ? detailText.noSmoking : "Oda içerisinde sigara içilmez"}</p>
                            </div>
                        </div>

                        <div className="border-t border-gray-600 pt-6">
                            <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">
                                {isEnglish ? detailText.cancellationHeading : "İptal POLİTİKAMIZ"}
                            </h3>
                            <p className="text-base leading-relaxed tracking-wide text-white">
                                {isEnglish
                                    ? detailText.cancellationText
                                    : "Rezervasyon yapılan tarihe 1 hafta kala iptallerde ücret iadesi yapılmamaktadır."}
                            </p>
                        </div>
                    </div>
                </section>

                <section className="bg-white w-full py-24 mt-12 mb-12">
                    <div className="max-w-[1320px] mx-auto px-8">
                        <div className="flex flex-col lg:flex-row gap-12">
                            <div className="w-full lg:w-[40%] space-y-6">
                                <p className="text-sm tracking-widest text-[#ab9a8b] uppercase">
                                    {isEnglish ? "YILDIZ HOTEL ÜRGÜP" : "YILDIZ OTEL ÜRGÜP"}
                                </p>
                                <h2 className="text-4xl md:text-5xl font-bold text-[#1c2c34]">
                                    {isEnglish ? detailText.availabilityHeading : "Müsaitliği Kontrol Et"}
                                </h2>
                                <p className="text-base text-[#1c2c34] leading-relaxed tracking-wide">
                                    {isEnglish
                                        ? detailText.availabilityDescription
                                        : "Müsaitliği kontrol etmek için tarih ve oda türünü seçip kontrol edebilirsiniz veya telefon ile aşağıdaki numaradan bize ulaşabilirsiniz."}
                                </p>

                                <div className="flex items-center gap-4 pt-6">
                                    <div className="w-12 h-12 rounded-full border-2 border-gray-400 flex items-center justify-center">
                                        <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-[#1c2c34] uppercase tracking-wider">
                                            {isEnglish ? detailText.contactForInformation : "Bilgi ve Rezervasyon"}
                                        </p>
                                        <p className="text-2xl font-bold text-[#1c2c34]">+90 532 564 52 77</p>
                                    </div>
                                </div>
                            </div>

                            <div className="w-full lg:w-[60%] bg-white p-8 shadow-lg">
                                <div className="mb-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                        <div>
                                            <label htmlFor="room-check-in" className="block text-sm font-medium text-gray-700 mb-2">Check-in</label>

                                            <div className="flex items-center justify-between w-full px-4 py-3 border border-gray-300 bg-white focus-within:ring-2 focus-within:ring-[#1f2d34]">
                                                <DatePicker
                                                    id="room-check-in"
                                                    ref={checkInRef}
                                                    selected={checkInDate}

                                                    onChange={(date: Date | null) => {
                                                        if (!date) return;

                                                        const nextIn = startOfDay(date);
                                                        setCheckInDate(nextIn);

                                                        // checkout en az 1 gün sonrası
                                                        const minOut = dfAddDays(nextIn, 1);
                                                        if (checkOutDate < minOut) setCheckOutDate(minOut);
                                                    }}
                                                    minDate={today}
                                                    dateFormat="dd/MM/yyyy"
                                                    className="w-full bg-transparent outline-none text-gray-800"
                                                    calendarClassName="rounded-xl shadow-xl"
                                                    popperClassName="z-50"
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() => checkInRef.current?.setOpen?.(true)}
                                                    className="ml-3 text-gray-500 hover:text-gray-700"
                                                    aria-label={isEnglish ? detailText.openCheckInCalendar : "Takvimi aç (check-in)"}
                                                >
                                                    <CalendarIcon className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </div>


                                        <div>
                                            <label htmlFor="room-check-out" className="block text-sm font-medium text-gray-700 mb-2">Check-out</label>

                                            <div className="flex items-center justify-between w-full px-4 py-3 border border-gray-300 bg-white focus-within:ring-2 focus-within:ring-[#1f2d34]">
                                                <DatePicker
                                                    id="room-check-out"
                                                    ref={checkOutRef}
                                                    selected={checkOutDate}

                                                    onChange={(date: Date | null) => {
                                                        if (!date) return;
                                                        setCheckOutDate(startOfDay(date));
                                                    }}
                                                    minDate={dfAddDays(checkInDate, 1)}
                                                    dateFormat="dd/MM/yyyy"
                                                    className="w-full bg-transparent outline-none text-gray-800"
                                                    calendarClassName="rounded-xl shadow-xl"
                                                    popperClassName="z-50"
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() => checkOutRef.current?.setOpen?.(true)}
                                                    className="ml-3 text-gray-500 hover:text-gray-700"
                                                    aria-label={isEnglish ? detailText.openCheckOutCalendar : "Takvimi aç (check-out)"}
                                                >
                                                    <CalendarIcon className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </div>

                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                                        <div className="md:col-span-1">
                                            <label htmlFor="room-type" className="block text-sm font-medium text-gray-700 mb-2">
                                                {isEnglish ? detailText.roomType : "Oda Türü"}
                                            </label>
                                            <select id="room-type" className="w-full px-2 py-4 border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#1f2d34]">
                                                <option>{roomName}</option>
                                            </select>
                                        </div>

                                        {/* ADULTS */}
                                        <div>
                                            <p id="room-adults-label" className="block text-sm font-medium text-gray-700 mb-2">
                                                {isEnglish ? detailText.adults : "Yetişkin"}
                                            </p>

                                            <div
                                                role="group"
                                                aria-labelledby="room-adults-label"
                                                className="flex items-center justify-between w-full px-4 py-2 border border-gray-300 bg-white focus-within:ring-2 focus-within:ring-[#1f2d34]"
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => setAdults((v) => clamp(v - 1, 1, 6))}
                                                    className="h-9 w-9 rounded-full border border-gray-300 grid place-items-center hover:bg-gray-50 transition-colors"
                                                    aria-label={isEnglish ? detailText.decreaseAdults : "Yetişkin azalt"}
                                                >
                                                    <ChevronDown className="h-4 w-4 text-gray-700" />
                                                </button>

                                                <span className="text-lg font-semibold text-gray-800">{adults}</span>

                                                <button
                                                    type="button"
                                                    onClick={() => setAdults((v) => clamp(v + 1, 1, 6))}
                                                    className="h-9 w-9 rounded-full border border-gray-300 grid place-items-center hover:bg-gray-50 transition-colors"
                                                    aria-label={isEnglish ? detailText.increaseAdults : "Yetişkin artır"}
                                                >
                                                    <ChevronUp className="h-4 w-4 text-gray-700" />
                                                </button>
                                            </div>
                                        </div>

                                        {/* CHILDREN */}
                                        <div>
                                            <p id="room-children-label" className="block text-sm font-medium text-gray-700 mb-2">
                                                {isEnglish ? detailText.children : "Çocuk"}
                                            </p>

                                            <div
                                                role="group"
                                                aria-labelledby="room-children-label"
                                                className="flex items-center justify-between w-full px-4 py-2 border border-gray-300 bg-white focus-within:ring-2 focus-within:ring-[#1f2d34]"
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => setChildren((v) => clamp(v - 1, 0, 6))}
                                                    className="h-9 w-9 rounded-full border border-gray-300 grid place-items-center hover:bg-gray-50 transition-colors"
                                                    aria-label={isEnglish ? detailText.decreaseChildren : "Çocuk azalt"}
                                                >
                                                    <ChevronDown className="h-4 w-4 text-gray-700" />
                                                </button>

                                                <span className="text-lg font-semibold text-gray-800">{children}</span>

                                                <button
                                                    type="button"
                                                    onClick={() => setChildren((v) => clamp(v + 1, 0, 6))}
                                                    className="h-9 w-9 rounded-full border border-gray-300 grid place-items-center hover:bg-gray-50 transition-colors"
                                                    aria-label={isEnglish ? detailText.increaseChildren : "Çocuk artır"}
                                                >
                                                    <ChevronUp className="h-4 w-4 text-gray-700" />
                                                </button>
                                            </div>
                                        </div>

                                    </div>
                                </div>

                                <Link
                                    href={isEnglish ? "/en/reservation" : "/reservation"}
                                    className="block w-full cursor-pointer px-6 py-4 bg-[#1f2d34] text-center text-white text-lg font-semibold tracking-wider uppercase hover:bg-[#2a3d47] transition-colors"
                                    prefetch={false}
                                >
                                    {isEnglish ? detailText.reservation : "Rezervasyon Yap"}
                                </Link>
                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-flex w-full items-center justify-center gap-2 border border-[#1c2c34]/20 px-6 py-3 text-center text-[#1c2c34] transition-colors hover:border-[#ab9a8b] hover:bg-[#f7f4f1]"
                                >
                                    <FaWhatsapp className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
                                    {isEnglish ? "Ask about this room on WhatsApp" : "Bu oda için WhatsApp’tan bilgi al"}
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-white w-full py-12">
                    <div className="max-w-[1280px] mx-auto px-8">
                        <p className="text-sm tracking-widest text-[#ab9a8b] uppercase mb-4">
                            {isEnglish ? "YILDIZ HOTEL" : "YILDIZ OTEL"}
                        </p>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#1c2c34] mb-12">
                            {isEnglish ? detailText.similarRooms : "Benzer Odalar"}
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {otherRooms.slice(0, 3).map((r) => (
                                <Link
                                    key={r.id}
                                    href={isEnglish ? `/en/rooms/${r.id}` : `/rooms/${r.id}`}
                                    className="group relative block overflow-hidden"
                                    prefetch={false}
                                >
                                    <div className="relative h-[460px] overflow-hidden">
                                        <Image
                                            src={r.images[0]}
                                            alt={isEnglish
                                                ? enHomeContent.rooms.detailsByRoom[r.id as keyof typeof enHomeContent.rooms.detailsByRoom]?.name ?? r.name
                                                : r.name}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500"></div>

                                        <div className="absolute bottom-8 left-0 right-0 px-8 text-white flex flex-col transition-all duration-500 group-hover:bottom-12">
                                            <p className="text-sm tracking-wider font-bold mb-2 uppercase">
                                                {r.price} $ / {isEnglish ? detailText.nightlyPrice : "Gecelik Fiyat"}
                                            </p>
                                            <h3 className="text-2xl font-bold">
                                                {isEnglish
                                                    ? enHomeContent.rooms.detailsByRoom[r.id as keyof typeof enHomeContent.rooms.detailsByRoom]?.name ?? r.name
                                                    : r.name}
                                            </h3>

                                            <div className="max-h-0 overflow-hidden transition-all duration-500 group-hover:max-h-20 group-hover:mt-4">
                                                <span className="text-sm tracking-wider uppercase relative pb-1 inline-block">
                                                    {isEnglish ? detailText.moreInformation : "Daha Fazla Bilgi"}
                                                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-500 delay-100 group-hover:w-full"></span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer locale={locale} />
            {fullscreenIndex !== null && (
                <div
                    className="fixed inset-0 bg-black/70 z-[9999] flex items-center justify-center p-8 md:p-12"
                    onClick={() => setFullscreenIndex(null)}
                >
                    <div
                        className="relative w-full max-w-6xl h-[55vh] flex items-center justify-center gallery-lightbox"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="gallery-lightbox__toolbar">
                            <div className="gallery-lightbox__counter">
                                {fullscreenIndex + 1} / {room.images.length}
                            </div>
                            <button
                                className="gallery-lightbox__close"
                                onClick={() => setFullscreenIndex(null)}
                                aria-label={isEnglish ? detailText.close : "Kapat"}
                            >
                                ×
                            </button>
                        </div>

                        <div className="grid w-full h-full grid-cols-[64px_1fr_64px] items-center gap-6 px-2 md:grid-cols-[80px_1fr_80px] md:gap-8">
                            <button
                                className="gallery-lightbox__nav"
                                onClick={() => {
                                    const prevIndex = (fullscreenIndex - 1 + room.images.length) % room.images.length;
                                    setFullscreenIndex(prevIndex);
                                }}
                                aria-label={isEnglish ? detailText.previousImage : "Önceki"}
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    className="h-6 w-6"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M15 19L8 12l7-7"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>

                            <div className="relative h-full w-full">
                                <Image
                                    src={room.images[fullscreenIndex]}
                                    alt={isEnglish
                                        ? detailText.imageAlt(roomName ?? room.name, fullscreenIndex)
                                        : `${room.name} - ${fullscreenIndex + 1}`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 1200px"
                                    className="object-cover shadow-2xl"
                                    priority
                                />
                            </div>

                            <button
                                className="gallery-lightbox__nav"
                                onClick={() => {
                                    const nextIndex = (fullscreenIndex + 1) % room.images.length;
                                    setFullscreenIndex(nextIndex);
                                }}
                                aria-label={isEnglish ? detailText.nextImage : "Sonraki"}
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    className="h-6 w-6"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M9 5l7 7-7 7"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};