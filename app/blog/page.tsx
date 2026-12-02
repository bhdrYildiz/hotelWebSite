import type { Metadata } from "next";
import BlogListing from "@/app/blog/BlogListing";

export const metadata: Metadata = {
  title: "Blog | Yıldız Otel Kapadokya - Ürgüp ve Kapadokya Rehberi",
  description:
    "Kapadokya ve Ürgüp’te gezi önerileri, aktiviteler ve konaklama ipuçları. Yıldız Otel Kapadokya blog yazılarını keşfedin.",
  keywords: [
    "kapadokya blog",
    "ürgüp gezi rehberi",
    "kapadokya aktiviteler",
    "kapadokya otel önerileri",
    "yıldız otel blog",
  ],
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
  alternates: {
    canonical: "https://www.yildizhotelcappadocia.com/blog",
    languages: {
      tr: "https://www.yildizhotelcappadocia.com/blog",
      en: "https://www.yildizhotelcappadocia.com/en/blog",
    },
  },
  openGraph: {
    title: "Blog | Yıldız Otel Kapadokya",
    description:
      "Kapadokya ve Ürgüp hakkında blog yazıları: gezi, aktiviteler ve konaklama önerileri.",
    url: "https://www.yildizhotelcappadocia.com/blog",
    siteName: "Yıldız Otel Kapadokya",
    images: [
      {
        url: "https://www.yildizhotelcappadocia.com/images/turlar/balon3.jpg",
        width: 1200,
        height: 630,
        alt: "Yıldız Otel Kapadokya Blog",
      },
    ],
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Yıldız Otel Kapadokya",
    description: "Kapadokya ve Ürgüp blog yazıları.",
    images: ["https://www.yildizhotelcappadocia.com/images/turlar/balon3.jpg"],
  },
};

export default function BlogPage({
  searchParams,
}: {
  searchParams?: Promise<{
    q?: string;
    tag?: string;
    category?: string;
    page?: string;
  }>;
}) {
  return <BlogListing locale="tr" searchParams={searchParams} />;
}
