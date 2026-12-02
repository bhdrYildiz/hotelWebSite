import type { Metadata } from "next";
import ToursClient from "../../tours/ToursClient";

const BASE_URL = "https://www.yildizhotelcappadocia.com";

export const metadata: Metadata = {
  title: "Cappadocia Tours and Activities | Yıldız Hotel Cappadocia",
  description:
    "Discover Cappadocia tours and activities, including hot air balloon rides, regional and green tours, ATV rides, horse riding, and jeep safaris. Explore tour descriptions and itineraries.",
  keywords: [
    "Cappadocia tours",
    "Cappadocia activities",
    "Cappadocia balloon tour",
    "Cappadocia ATV tour",
    "Cappadocia horse riding",
    "Cappadocia jeep safari",
    "Cappadocia regional tour",
    "Cappadocia green tour",
  ],
  alternates: {
    canonical: `${BASE_URL}/en/tours`,
    languages: {
      tr: `${BASE_URL}/tours`,
      en: `${BASE_URL}/en/tours`,
    },
  },
  openGraph: {
    title: "Cappadocia Tours and Activities | Yıldız Hotel Cappadocia",
    description:
      "Explore descriptions and itineraries for hot air balloon, regional, green, ATV, horse riding, and jeep safari tours in Cappadocia.",
    url: `${BASE_URL}/en/tours`,
    siteName: "Yıldız Hotel Cappadocia",
    images: [
      {
        url: `${BASE_URL}/images/turlar/red2.jpg`,
        width: 1200,
        height: 630,
        alt: "Cappadocia tours and activities",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function EnglishToursPage() {
  return (
    <div lang="en">
      <ToursClient locale="en" />
    </div>
  );
}
