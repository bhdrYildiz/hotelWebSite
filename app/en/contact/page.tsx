import type { Metadata } from "next";
import ContactClient from "@/app/contact/ContactClient";

const BASE_URL = "https://www.yildizhotelcappadocia.com";

export const metadata: Metadata = {
  title: "Contact | Yıldız Hotel Cappadocia - Ürgüp",
  description:
    "Contact Yıldız Hotel Cappadocia in Ürgüp. Find our address, phone number and email, or send us a reservation or information request.",
  keywords: [
    "Cappadocia hotel contact",
    "Ürgüp hotel contact",
    "Ürgüp hotel address",
    "Nevşehir hotel phone",
    "Cappadocia hotel reservation",
    "Yıldız Hotel Cappadocia",
  ],
  alternates: {
    canonical: `${BASE_URL}/en/contact`,
    languages: {
      tr: `${BASE_URL}/contact`,
      en: `${BASE_URL}/en/contact`,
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
    title: "Contact | Yıldız Hotel Cappadocia",
    description:
      "Contact Yıldız Hotel in Ürgüp by phone, email or through the contact form.",
    url: `${BASE_URL}/en/contact`,
    siteName: "Yıldız Hotel Cappadocia",
    images: [
      {
        url: `${BASE_URL}/images/otelBahce/resim12.jpeg`,
        width: 1200,
        height: 630,
        alt: "Contact Yıldız Hotel Cappadocia",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Yıldız Hotel Cappadocia",
    description:
      "Contact Yıldız Hotel in Ürgüp by phone, email or through the contact form.",
    images: [`${BASE_URL}/images/otelBahce/resim12.jpeg`],
  },
};

export default function EnglishContactPage() {
  return (
    <div lang="en">
      <ContactClient locale="en" />
    </div>
  );
}
