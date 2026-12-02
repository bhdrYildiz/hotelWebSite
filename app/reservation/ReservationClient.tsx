"use client";

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import PageHero from "../components/PageHero";
import ReselivaWidget from "./ReselivaWidget";

export default function ReservationClient({
    locale = "tr",
}: {
    locale?: "tr" | "en";
}) {
    const isEnglish = locale === "en";

    return (
        <>
            <Header />
            <main lang={locale} className="font-cormorant bg-white">
                <PageHero
                    title={isEnglish ? "RESERVATION" : "REZERVASYON"}
                    subtitle={
                        isEnglish
                            ? "- CHECK AVAILABILITY FOR YOUR DATES -"
                            : "- TARİHLERİNİZ İÇİN MÜSAİTLİĞİ KONTROL EDİN -"
                    }
                    backgroundImage="/images/otelBahce/resim5.jpeg"
                    breadcrumbs={[
                        { label: isEnglish ? "HOME" : "ANA SAYFA", href: isEnglish ? "/en" : "/" },
                        { label: isEnglish ? "RESERVATION" : "REZERVASYON" },
                    ]}
                />
                <section className="px-4 py-12 md:px-6 md:py-20">
                    <div className="mx-auto max-w-[1200px] border border-[#d7d2cc] bg-white shadow-sm">
                        <div className="border-b border-[#d7d2cc] px-5 py-6 text-center md:px-8">
                            <h2 className="text-2xl font-bold tracking-wide text-[#1c2c34] md:text-3xl">
                                {isEnglish ? "Online Reservation" : "Online Rezervasyon"}
                            </h2>
                            <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-[#1c2c34] md:text-base">
                                {isEnglish
                                    ? "Check room availability for your dates in the reservation system."
                                    : "Rezervasyon aracında tarihleriniz için oda müsaitliğini inceleyin."}
                            </p>
                        </div>
                        <div className="p-3 sm:p-5 md:p-6">
                            <ReselivaWidget key={locale} locale={locale} />
                        </div>
                    </div>
                </section>
            </main>
            <Footer locale={locale} />
        </>
    );
}
