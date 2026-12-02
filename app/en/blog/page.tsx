import type { Metadata } from "next";
import BlogListing from "@/app/blog/BlogListing";

export const metadata: Metadata = {
  title: "Cappadocia Travel Blog | Yıldız Hotel",
  description:
    "Explore travel tips, activities and local recommendations for Ürgüp and Cappadocia.",
  keywords: [
    "Cappadocia travel blog",
    "Ürgüp travel guide",
    "Cappadocia activities",
    "Cappadocia travel tips",
  ],
  alternates: {
    canonical: "https://www.yildizhotelcappadocia.com/en/blog",
    languages: {
      tr: "https://www.yildizhotelcappadocia.com/blog",
      en: "https://www.yildizhotelcappadocia.com/en/blog",
    },
  },
  openGraph: {
    title: "Cappadocia Travel Blog | Yıldız Hotel",
    description:
      "Travel guides, activities and local recommendations for Ürgüp and Cappadocia.",
    url: "https://www.yildizhotelcappadocia.com/en/blog",
    siteName: "Yıldız Hotel Cappadocia",
    images: [
      {
        url: "https://www.yildizhotelcappadocia.com/images/turlar/balon3.jpg",
        width: 1200,
        height: 630,
        alt: "Yıldız Hotel Cappadocia Blog",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cappadocia Travel Blog | Yıldız Hotel",
    description: "Travel guides and recommendations for Cappadocia.",
    images: ["https://www.yildizhotelcappadocia.com/images/turlar/balon3.jpg"],
  },
};

export default function EnglishBlogPage({
  searchParams,
}: {
  searchParams?: Promise<{
    q?: string;
    tag?: string;
    category?: string;
    page?: string;
  }>;
}) {
  return <BlogListing locale="en" searchParams={searchParams} />;
}
