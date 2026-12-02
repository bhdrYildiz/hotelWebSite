import type { Metadata } from "next";
import CookiePolicyClient from "@/app/cerez-politikasi/CookiePolicyClient";

const BASE_URL = "https://www.yildizhotelcappadocia.com";

export const metadata: Metadata = {
  title: "Cookie Policy | Yıldız Hotel Cappadocia",
  description:
    "Learn about cookies used on the Yıldız Hotel Cappadocia website, Google Analytics and how to manage your cookie preferences.",
  alternates: {
    canonical: `${BASE_URL}/en/cookie-policy`,
    languages: {
      tr: `${BASE_URL}/cerez-politikasi`,
      en: `${BASE_URL}/en/cookie-policy`,
    },
  },
  openGraph: {
    title: "Cookie Policy | Yıldız Hotel Cappadocia",
    description:
      "Information about website cookies, Google Analytics and cookie preferences.",
    url: `${BASE_URL}/en/cookie-policy`,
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

export default function EnglishCookiePolicyPage() {
  return <CookiePolicyClient locale="en" />;
}
