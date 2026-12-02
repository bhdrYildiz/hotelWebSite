import type { Metadata } from "next";
import ReservationClient from "@/app/reservation/ReservationClient";

const BASE_URL = "https://www.yildizhotelcappadocia.com";

export const metadata: Metadata = {
  title: "Reservation | Yıldız Hotel Cappadocia - Ürgüp",
  description:
    "Check room availability for your dates and continue to the online reservation system at Yıldız Hotel Cappadocia.",
  keywords: [
    "Cappadocia hotel reservation",
    "Ürgüp hotel reservation",
    "online hotel reservation",
    "Yıldız Hotel Cappadocia reservation",
  ],
  alternates: {
    canonical: `${BASE_URL}/en/reservation`,
    languages: {
      tr: `${BASE_URL}/reservation`,
      en: `${BASE_URL}/en/reservation`,
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Reservation | Yıldız Hotel Cappadocia",
    description:
      "Check room availability for your dates through the online reservation system.",
    url: `${BASE_URL}/en/reservation`,
    siteName: "Yıldız Hotel Cappadocia",
    images: [
      {
        url: `${BASE_URL}/images/otelBahce/resim5.jpeg`,
        width: 1200,
        height: 630,
        alt: "Yıldız Hotel Cappadocia reservation",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reservation | Yıldız Hotel Cappadocia",
    description:
      "Check room availability for your dates through the online reservation system.",
    images: [`${BASE_URL}/images/otelBahce/resim5.jpeg`],
  },
};

export default function EnglishReservationPage() {
  return (
    <div lang="en">
      <ReservationClient locale="en" />
    </div>
  );
}
