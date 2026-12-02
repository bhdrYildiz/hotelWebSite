import type { Metadata } from "next";
import Header from "../components/Header";
import Slider from "../components/Slider";
import AboutSection from "../components/AboutSection";
import RoomsSection from "../components/RoomsSection";
import FacilitiesSection from "../components/FacilitiesSection";
import TestimonialsSection from "../components/TestimonialsSection";
import BlogSection from "../components/BlogSection";
import Footer from "../components/Footer";
import CallToActionBanner from "../components/CallToActionBanner";
import ToursSection from "../components/ToursSection";

const BASE_URL = "https://www.yildizhotelcappadocia.com";

export const metadata: Metadata = {
  title: "Yıldız Hotel Cappadocia | Ürgüp",
  description:
    "Welcome to Yıldız Hotel Cappadocia in Ürgüp. Discover our rooms, hotel facilities, tours and travel guides.",
  alternates: {
    canonical: `${BASE_URL}/en`,
    languages: {
      tr: BASE_URL,
      en: `${BASE_URL}/en`,
    },
  },
  openGraph: {
    title: "Yıldız Hotel Cappadocia | Ürgüp",
    description:
      "Welcome to Yıldız Hotel Cappadocia in Ürgüp. Discover our rooms, hotel facilities, tours and travel guides.",
    url: `${BASE_URL}/en`,
    siteName: "Yıldız Hotel Cappadocia",
    images: [
      {
        url: `${BASE_URL}/images/banner.jpg`,
        width: 1200,
        height: 630,
        alt: "Yıldız Hotel Cappadocia",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function EnglishHomePage() {
  return (
    <div lang="en">
      <Header />
      <main className="mt-0">
        <section className="relative">
          <Slider locale="en" />
          <AboutSection locale="en" />
          <RoomsSection locale="en" />
          <FacilitiesSection locale="en" />
          <div
            className="relative h-[500px] bg-fixed bg-center bg-cover"
            style={{ backgroundImage: "url('/images/otelBahce/resim6.webp')" }}
          />
          <ToursSection locale="en" />
          <TestimonialsSection locale="en" />
          <BlogSection locale="en" />
          <CallToActionBanner locale="en" />
        </section>
      </main>
      <Footer locale="en" />
    </div>
  );
}
