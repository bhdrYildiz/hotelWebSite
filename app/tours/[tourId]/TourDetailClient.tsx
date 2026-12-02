"use client";

import React, {
    useState
} from "react";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { Accordion, AccordionItem } from "../../components/ui/accordion";
import { BadgeCheck, Mail, MapPin, Phone } from "lucide-react";
import PhotoGallery from "../PhotoGallery";
import { getTourById } from "@/app/data/tours";
import PageHero from "@/app/components/PageHero";
import Link from 'next/link';
import Image from "next/image";
import { tours } from "@/app/data/tours";
import { enHomeContent } from "@/app/data/enHomeContent";

export default function TourDetailClient({
    tourId,
    locale = "tr",
}: {
    tourId: string;
    locale?: "tr" | "en";
}) {
    const isEnglish = locale === "en";
    const detailText = enHomeContent.tours.detailPage;
    const [isSending, setIsSending] = useState(false);
    const [status, setStatus] = useState<null | { type: "ok" | "error"; msg: string }>(null);
    const otherTours = tours.filter(t => t.id !== tourId).slice(0, 3);
    const tour = getTourById(tourId);

    const tourBlogMap: Record<string, { slug: string; title: string; excerpt: string }[]> = {
        "ballon-tour": [
            {
                slug: "kapadokya-balon-turu-guvenli-mi-fiyatlar",
                title: "Kapadokya Balon Turu – Güvenli mi? Fiyatlar ve Bilmeniz Gerekenler",
                excerpt: "Balon turu güvenli mi, fiyatlar neye göre değişir? Merak edilen tüm soruların cevabı.",
            },
            {
                slug: "kapadokyada-yapilacak-aktiviteler",
                title: "Kapadokya'da Yapılacak Aktiviteler Rehberi",
                excerpt: "Balon turundan ATV'ye, vadi yürüyüşünden jeep safari'ye Kapadokya aktiviteleri.",
            },
        ],
        "atv-tour": [
            {
                slug: "kapadokyada-yapilacak-aktiviteler",
                title: "Kapadokya'da Yapılacak Aktiviteler Rehberi",
                excerpt: "ATV safari, at binme, balon turu ve daha fazlası — Kapadokya aktivite rehberi.",
            },
        ],
        "at-tour": [
            {
                slug: "kapadokyada-yapilacak-aktiviteler",
                title: "Kapadokya'da Yapılacak Aktiviteler Rehberi",
                excerpt: "At binme, ATV safari, balon turu ve daha fazlası — Kapadokya aktivite rehberi.",
            },
        ],
        "safari-tour": [
            {
                slug: "kapadokyada-yapilacak-aktiviteler",
                title: "Kapadokya'da Yapılacak Aktiviteler Rehberi",
                excerpt: "Jeep safari, ATV turu, at binme ve daha fazlası — Kapadokya aktivite rehberi.",
            },
        ],
        "red-tour": [
            {
                slug: "kapadokya-gezilecek-yerler",
                title: "Kapadokya'da Gezilecek Yerler: Vadiler, Müzeler ve Fotoğraf Noktaları",
                excerpt: "Devrent, Paşabağları, Göreme, Uçhisar ve daha fazlası için kapsamlı rehber.",
            },
            {
                slug: "kapadokyada-yapilacak-aktiviteler",
                title: "Kapadokya'da Yapılacak Aktiviteler Rehberi",
                excerpt: "Kırmızı tur, yeşil tur, balon turu ve daha fazlası — Kapadokya aktivite rehberi.",
            },
        ],
        "green-tour": [
            {
                slug: "kapadokya-gezilecek-yerler",
                title: "Kapadokya'da Gezilecek Yerler: Vadiler, Müzeler ve Fotoğraf Noktaları",
                excerpt: "Ihlara Vadisi, Kaymaklı Yeraltı Şehri ve daha fazlası için kapsamlı rehber.",
            },
            {
                slug: "kapadokyada-yapilacak-aktiviteler",
                title: "Kapadokya'da Yapılacak Aktiviteler Rehberi",
                excerpt: "Yeşil tur, kırmızı tur, balon turu ve daha fazlası — Kapadokya aktivite rehberi.",
            },
        ],
    };

    async function handleInfoSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const formEl = e.currentTarget;
        setStatus(null);

        const form = new FormData(formEl);

        const name = String(form.get("fullName") || "").trim();
        const email = String(form.get("email") || "").trim();
        const phone = String(form.get("phone") || "").trim();
        const message = String(form.get("message") || "").trim();

        const phoneRegex = /^05[0-9]{9}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name) {
            setStatus({
                type: "error",
                msg: isEnglish ? detailText.nameRequired : "Lütfen ad soyad giriniz.",
            });
            return;
        }

        if (!phoneRegex.test(phone)) {
            setStatus({
                type: "error",
                msg: isEnglish
                    ? detailText.phoneInvalid
                    : "Lütfen geçerli bir telefon numarası giriniz (05XXXXXXXXX).",
            });
            return;
        }

        if (!emailRegex.test(email)) {
            setStatus({
                type: "error",
                msg: isEnglish
                    ? detailText.emailInvalid
                    : "Lütfen geçerli bir e-posta adresi giriniz.",
            });
            return;
        }

        if (!message) {
            setStatus({
                type: "error",
                msg: isEnglish ? detailText.messageRequired : "Lütfen mesaj alanını doldurunuz.",
            });
            return;
        }

        setIsSending(true);

        const payload = {
            source: "tour",
            tourTitle: tour?.title,
            tourId,
            name: String(form.get("fullName") || "").trim(),
            email: String(form.get("email") || "").trim(),
            phone: String(form.get("phone") || "").trim(),
            subject: `Tur Bilgi: ${tour?.title ?? ""}`,
            message: String(form.get("message") || "").trim(),
        };

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await res.json();

            if (!res.ok || !data.ok) {
                const apiError = data.error || (
                    isEnglish ? detailText.requestError : "Gönderim başarısız."
                );
                const translatedApiErrors: Record<string, string> = {
                    "Lütfen ad, e-posta ve mesaj alanlarını doldurun.":
                        detailText.serverValidationError,
                    "Sunucu mail ayarları eksik (ENV).":
                        detailText.serverConfigurationError,
                    "Mail gönderilemedi. SMTP ayarlarını kontrol edin.":
                        detailText.serverSendError,
                };
                setStatus({
                    type: "error",
                    msg: isEnglish ? translatedApiErrors[apiError] ?? apiError : apiError,
                });
                return;
            }

            setStatus({
                type: "ok",
                msg: isEnglish
                    ? detailText.requestSuccess
                    : "Talebiniz alındı. En kısa sürede size dönüş yapacağız.",
            });
            formEl.reset();
        } catch (err) {
            console.error("FETCH_ERROR:", err);
            setStatus({
                type: "error",
                msg: isEnglish
                    ? detailText.connectionError
                    : "Bağlantı hatası. Lütfen tekrar deneyin.",
            });
        } finally {
            setIsSending(false);
        }
    }

    if (!tour) {
        return (
            <div className="text-center py-20 text-lg">
                {isEnglish ? "Tour not found." : "Tur bulunamadı."}
            </div>
        );
    }

    const englishTour =
        enHomeContent.tours.listingPage.tours[
            tourId as keyof typeof enHomeContent.tours.listingPage.tours
        ];
    const pageTitle = isEnglish
        ? enHomeContent.tours.titles[
              tourId as keyof typeof enHomeContent.tours.titles
          ]
        : tour.title;
    const pageDescription = isEnglish ? englishTour.description : tour.description;
    const additionalProgram =
        detailText.additionalProgramByTour[
            tourId as keyof typeof detailText.additionalProgramByTour
        ] ?? [];
    const program = isEnglish
        ? [...englishTour.program, ...additionalProgram]
        : tour.program;
    const included = isEnglish
        ? detailText.includedByTour[
              tourId as keyof typeof detailText.includedByTour
          ]
        : tour.included;
    const excluded = isEnglish
        ? detailText.excludedByTour[
              tourId as keyof typeof detailText.excludedByTour
          ]
        : tour.excluded;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "TouristTrip",
        "name": pageTitle,
        "description": pageDescription,
        "url": `https://www.yildizhotelcappadocia.com${isEnglish ? "/en" : ""}/tours/${tour.id}`,
        "inLanguage": isEnglish ? "en" : "tr",
        "image": `https://www.yildizhotelcappadocia.com${tour.gallery?.[0] ?? tour.image}`,
        "offers": {
            "@type": "Offer",
            "price": tour.price.replace(/[^0-9.]/g, ""),
            "priceCurrency": "EUR",
            "availability": "https://schema.org/InStock",
            "url": `https://www.yildizhotelcappadocia.com${isEnglish ? "/en" : ""}/tours/${tour.id}`,
        },
        "provider": {
            "@type": "LocalBusiness",
            "name": "Yıldız Otel Kapadokya",
            "url": "https://www.yildizhotelcappadocia.com",
            "telephone": "+903843414610",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "Kavaklıönü Mah., Atatürk Blv. No:61",
                "addressLocality": "Ürgüp",
                "addressRegion": "Nevşehir",
                "postalCode": "50400",
                "addressCountry": "TR"
            }
        },
        "touristType": isEnglish
            ? ["Families", "Couples", "Groups of friends"]
            : ["Aile", "Çift", "Arkadaş Grubu"],
        "itinerary": program.map((step, i) => ({
            "@type": "TouristAttraction",
            "name": step.title,
            "description": step.description,
            "position": i + 1,
        })),
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main className="bg-[#f7f4f1] font-cormorant">
                <PageHero
                    title={pageTitle}
                    subtitle={isEnglish ? detailText.heroSubtitle : "- TUR DETAYLARINI İNCELEYİN -"}
                    backgroundImage={tour.gallery?.[0] ?? tour.image}
                    hideCurrentPageOnMobile
                    breadcrumbs={[
                        { label: isEnglish ? detailText.home : 'ANA SAYFA', href: isEnglish ? "/en" : '/' },
                        { label: isEnglish ? detailText.tourList : 'TUR VE AKTİVİTELER', href: isEnglish ? "/en/tours" : '/tours' },
                        { label: pageTitle },
                    ]}
                />
                <section className="max-w-[1400px] mx-auto px-6 py-16 grid lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2 space-y-10">
                        <div className="bg-white shadow-sm border border-[#e6e0da] p-8">
                            <h2 className="text-3xl font-bold text-[#1c2c34] text-center md:text-left">
                                {isEnglish ? detailText.detailsHeading : "Tur Detaylari"}
                            </h2>
                            <p className="text-gray-900 mt-4 leading-relaxed tracking-wide text-center md:text-left">
                                {pageDescription}
                            </p>
                        </div>

                        <div className="bg-white shadow-sm border border-[#e6e0da] p-8">
                            <h3 className="text-3xl font-semibold text-[#1c2c34] mb-4 text-center md:text-left">
                                {isEnglish ? detailText.itineraryHeading : "Tur Programi"}
                            </h3>
                            <Accordion type="single" defaultIndex={0}>
                                {program.map((item, i) => (
                                    <AccordionItem
                                        key={item.title}
                                        title={item.title}
                                        index={i}
                                        openContentClassName="max-md:max-h-[2000px]"
                                    >
                                        <p className="text-base text-[#1c2c34] leading-relaxed tracking-wide">{item.description}</p>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>


                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-white shadow-sm border border-[#e6e0da] p-6">
                                <h4 className="text-xl font-semibold text-[#1c2c34] mb-2">
                                    {isEnglish ? detailText.includedHeading : "Dahiller"}
                                </h4>
                                <ul className="list-disc list-inside text-gray-800 space-y-1">
                                    {included.map((inc, i) => <li key={i}>{inc}</li>)}
                                </ul>
                            </div>
                            <div className="bg-white shadow-sm border border-[#e6e0da] p-6">
                                <h4 className="text-xl font-semibold text-[#1c2c34] mb-2">
                                    {isEnglish ? detailText.excludedHeading : "Haricler"}
                                </h4>
                                <ul className="list-disc list-inside text-gray-800 space-y-1">
                                    {excluded.map((exc, i) => <li key={i}>{exc}</li>)}
                                </ul>
                            </div>
                        </div>

                        <div className="bg-white shadow-sm border border-[#e6e0da] p-8">
                            <h3 className="text-2xl font-semibold text-[#1c2c34] mb-4">
                                {isEnglish ? detailText.galleryHeading : "Fotograf Galerisi"}
                            </h3>
                            <PhotoGallery images={tour.gallery} />
                        </div>
                    </div>

                    <div className="space-y-6 sticky top-24 self-start">
                        <div id="info-form" className="bg-white p-6 shadow-sm border border-[#e6e0da]">
                            <h4 className="text-xl font-bold text-[#1c2c34] mb-2">
                                {isEnglish ? detailText.inquiryHeading : "Tur Hakkinda Bilgi Al"}
                            </h4>
                            <p className="text-sm text-gray-600 mb-4">
                                {isEnglish
                                    ? detailText.inquiryDescription
                                    : "Size en kisa surede geri donelim."}
                            </p>
                            <form className="space-y-3" onSubmit={handleInfoSubmit}>
                                <label htmlFor="tour-inquiry-name" className="sr-only">
                                    {isEnglish ? "Full name" : "Ad Soyad"}
                                </label>
                                <input
                                    id="tour-inquiry-name"
                                    type="text"
                                    name="fullName"
                                    placeholder={isEnglish ? detailText.fullNamePlaceholder : "Ad Soyad"}
                                    className="w-full p-3 border border-[#e6e0da] rounded focus:ring-2 focus:ring-[#ab9a8b] outline-none"
                                    required
                                />
                                <label htmlFor="tour-inquiry-phone" className="sr-only">
                                    {isEnglish ? "Phone number" : "Telefon"}
                                </label>
                                <input
                                    id="tour-inquiry-phone"
                                    type="tel"
                                    name="phone"
                                    placeholder={isEnglish
                                        ? detailText.phonePlaceholder
                                        : "Telefon (05XXXXXXXXX)"}
                                    inputMode="numeric"
                                    maxLength={11}
                                    pattern="^05[0-9]{9}$"
                                    title={isEnglish
                                        ? detailText.phoneTitle
                                        : "Telefon numarası 05 ile başlamalı ve 11 haneli olmalıdır"}
                                    onInput={(e) => {
                                        e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, "");
                                    }}
                                    className="w-full p-3 border border-[#e6e0da] rounded focus:ring-2 focus:ring-[#ab9a8b] outline-none"
                                    required
                                />
                                <label htmlFor="tour-inquiry-email" className="sr-only">
                                    {isEnglish ? "Email address" : "E-posta"}
                                </label>
                                <input
                                    id="tour-inquiry-email"
                                    type="email"
                                    name="email"
                                    placeholder={isEnglish
                                        ? detailText.emailPlaceholder
                                        : "E-posta (ornek@mail.com)"}
                                    pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                                    title={isEnglish
                                        ? detailText.emailTitle
                                        : "Geçerli bir e-posta adresi giriniz"}
                                    className="w-full p-3 border border-[#e6e0da] rounded focus:ring-2 focus:ring-[#ab9a8b] outline-none"
                                    required
                                />
                                <label htmlFor="tour-inquiry-message" className="sr-only">
                                    {isEnglish ? "Message" : "Mesaj"}
                                </label>
                                <textarea
                                    id="tour-inquiry-message"
                                    name="message"
                                    rows={4}
                                    placeholder={isEnglish
                                        ? detailText.messagePlaceholder
                                        : "Mesajiniz (En az 10 karakter)"}
                                    minLength={10}
                                    title={isEnglish
                                        ? detailText.messageTitle
                                        : "Mesaj en az 10 karakter olmalıdır"}
                                    className="w-full p-3 border border-[#e6e0da] rounded focus:ring-2 focus:ring-[#ab9a8b] outline-none"
                                    required
                                />
                                <button
                                    type="submit"
                                    disabled={isSending}
                                    className={`w-full uppercase tracking-wide text-sm py-3 transition-all duration-300
                                    ${isSending ? "opacity-60 cursor-not-allowed bg-[#ab9a8b]" : "cursor-pointer bg-[#ab9a8b] hover:bg-[#1c2c34]"}
                                    text-white`}
                                >
                                    {isSending
                                        ? (isEnglish ? detailText.sending : "GÖNDERİLİYOR...")
                                        : (isEnglish ? detailText.submitInquiry : "Bilgi Al")}
                                </button>
                                {status && (
                                    <p className={`text-sm ${status.type === "ok" ? "text-green-700" : "text-red-700"}`}>
                                        {status.msg}
                                    </p>
                                )}
                            </form>
                        </div>
                        <div className="space-y-3 text-gray-900 text-sm bg-white p-6 shadow-sm border border-[#e6e0da]">
                            <div className="flex items-center gap-2">
                                <BadgeCheck size={16} className="text-[#1c2c34] font-bold" />
                                <span>
                                    {isEnglish ? detailText.freeCancellation : "Ücretsiz İptal"}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin size={16} className="text-[#1c2c34] font-bold" />
                                <span>
                                    {isEnglish ? detailText.hotelPickup : "Otelden alma hizmeti dahildir"}
                                </span>
                            </div>

                            <div className="mt-4 border-t border-gray-200 pt-4 space-y-2">
                                <div className="flex items-center gap-2">
                                    <Phone size={16} className="text-[#1c2c34] font-semibold" />
                                    <a href="tel:+905325645277" className="hover:underline">
                                        +90 532 564 52 77
                                    </a>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Mail size={16} className="text-[#1c2c34] font-semibold" />
                                    <a href="mailto:info@yildizhotelcappadocia.com" className="hover:underline">info@yildizhotelcappadocia.com</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="bg-[#f7f4f1] border-t border-[#e6e0da] py-16">
                    <div className="max-w-[1400px] mx-auto px-6">

                        <p className="text-sm tracking-widest text-[#ab9a8b] uppercase mb-2">
                            {isEnglish ? detailText.otherToursEyebrow : "Diğer Aktiviteler"}
                        </p>
                        <h3 className="text-2xl md:text-3xl text-[#1c2c34] mb-10">
                            {isEnglish ? detailText.otherToursHeading : "Bunlara da göz atabilirsiniz"}
                        </h3>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {otherTours.map((item) => (
                                <Link
                                    key={item.id}
                                    href={isEnglish ? `/en/tours/${item.id}` : `/tours/${item.id}`}
                                    className="group bg-white border border-[#e6e0da] overflow-hidden hover:shadow-md transition-all duration-300"
                                >
                                    <div className="relative w-full h-56 overflow-hidden">
                                        <span className="absolute top-3 left-3 z-10 bg-[#ab9a8b] text-white text-xs px-2 py-1">
                                            {isEnglish ? detailText.popular : "Popüler"}
                                        </span>

                                        <Image
                                            src={item.image}
                                            alt={isEnglish
                                                ? enHomeContent.tours.titles[item.id as keyof typeof enHomeContent.tours.titles]
                                                : item.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition duration-500"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
                                    </div>
                                    <div className="p-5 space-y-3">
                                        <h4 className="text-lg font-semibold text-[#1c2c34] group-hover:text-[#ab9a8b] transition">
                                            {isEnglish
                                                ? enHomeContent.tours.titles[item.id as keyof typeof enHomeContent.tours.titles]
                                                : item.title}
                                        </h4>

                                        <p className="text-sm text-gray-600 line-clamp-2">
                                            {isEnglish
                                                ? enHomeContent.tours.listingPage.tours[item.id as keyof typeof enHomeContent.tours.listingPage.tours].description
                                                : item.description}
                                        </p>

                                        <div className="flex items-center justify-between pt-3">
                                            <span className="text-[#ab9a8b] font-semibold">
                                                {item.price}
                                            </span>

                                            <span className="text-xs uppercase tracking-widest text-[#1c2c34] group-hover:text-[#ab9a8b]">
                                                {isEnglish ? detailText.inspectTour : "İncele"} →
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            {(tourBlogMap[tourId] ?? []).length > 0 && (
                <section className="bg-white border-t border-[#e6e0da] py-16">
                    <div className="max-w-[1400px] mx-auto px-6">
                        <p className="text-sm tracking-widest text-[#ab9a8b] uppercase mb-2">
                            {isEnglish ? detailText.relatedBlogEyebrow : "Faydalı Bilgiler"}
                        </p>
                        <h3 className="text-2xl md:text-3xl text-[#1c2c34] mb-8">
                            {isEnglish ? detailText.relatedBlogHeading : "İlgili Blog Yazıları"}
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {(tourBlogMap[tourId] ?? []).map((post) => (
                                <Link
                                    key={post.slug}
                                    href={`/blog/${post.slug}`}
                                    className="group p-6 border border-[#e6e0da] bg-[#f7f4f1] hover:border-[#ab9a8b] transition-colors duration-300"
                                >
                                    <h4 className="text-lg text-[#1c2c34] leading-snug group-hover:text-[#ab9a8b] transition-colors duration-300">
                                        {isEnglish
                                            ? enHomeContent.blog.posts[post.slug as keyof typeof enHomeContent.blog.posts].title
                                            : post.title}
                                    </h4>
                                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                                        {isEnglish
                                            ? enHomeContent.blog.posts[post.slug as keyof typeof enHomeContent.blog.posts].excerpt
                                            : post.excerpt}
                                    </p>
                                    <span className="mt-4 inline-flex items-center gap-2 text-xs tracking-widest uppercase text-[#ab9a8b]">
                                        {isEnglish ? detailText.readMore : "Devamını Oku"} →
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
            <Footer locale={locale} />
        </>
    );
};