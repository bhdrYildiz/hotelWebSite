import type { Metadata } from "next";
import GalleryClient from "../../gallery/GalleryClient";

const BASE_URL = "https://www.yildizhotelcappadocia.com";

export const metadata: Metadata = {
  title: "Gallery | Yıldız Hotel Cappadocia - Hotel Photos in Ürgüp",
  description:
    "Explore photos of Yıldız Hotel Cappadocia, including its stone rooms, garden and hotel setting in Ürgüp.",
  keywords: [
    "Cappadocia hotel gallery",
    "Ürgüp hotel photos",
    "Cappadocia stone room photos",
    "Yıldız Hotel Cappadocia photos",
    "Nevşehir hotel gallery",
  ],
  alternates: {
    canonical: `${BASE_URL}/en/gallery`,
    languages: {
      tr: `${BASE_URL}/gallery`,
      en: `${BASE_URL}/en/gallery`,
    },
  },
  openGraph: {
    title: "Gallery | Yıldız Hotel Cappadocia",
    description:
      "Browse photos of Yıldız Hotel Cappadocia, its stone rooms and garden in Ürgüp.",
    url: `${BASE_URL}/en/gallery`,
    siteName: "Yıldız Hotel Cappadocia",
    images: [
      {
        url: `${BASE_URL}/images/otelBahce/resim10.jpeg`,
        width: 1200,
        height: 630,
        alt: "Yıldız Hotel Cappadocia gallery",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery | Yıldız Hotel Cappadocia",
    description:
      "Photos of the hotel, stone rooms and garden in Ürgüp.",
    images: [`${BASE_URL}/images/otelBahce/resim10.jpeg`],
  },
};

export default function EnglishGalleryPage() {
  return (
    <div lang="en">
      <GalleryClient locale="en" />
    </div>
  );
}
