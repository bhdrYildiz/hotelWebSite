import type { Metadata } from "next";
import KvkkContent from "@/app/kvkk/KvkkContent";

const BASE_URL = "https://www.yildizhotelcappadocia.com";

export const metadata: Metadata = {
  title: "Personal Data Protection Notice (KVKK) | Yıldız Hotel Cappadocia",
  description:
    "Read Yıldız Hotel Cappadocia's personal data processing and data subject information under Türkiye's Personal Data Protection Law (KVKK).",
  alternates: {
    canonical: `${BASE_URL}/en/kvkk`,
    languages: {
      tr: `${BASE_URL}/kvkk`,
      en: `${BASE_URL}/en/kvkk`,
    },
  },
  openGraph: {
    title: "Personal Data Protection Notice (KVKK) | Yıldız Hotel Cappadocia",
    description:
      "Information about personal data processing and data subject rights under KVKK.",
    url: `${BASE_URL}/en/kvkk`,
    siteName: "Yıldız Hotel Cappadocia",
    images: [
      {
        url: `${BASE_URL}/images/otelBahce/resim3.jpg`,
        width: 1200,
        height: 630,
        alt: "Yıldız Hotel Cappadocia",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function EnglishKvkkPage() {
  return <KvkkContent locale="en" />;
}
