import type { Metadata } from "next";
import AboutClient from "../../about/AboutClient";

const BASE_URL = "https://www.yildizhotelcappadocia.com";

export const metadata: Metadata = {
  title: "About Us | Yıldız Hotel Cappadocia - Ürgüp",
  description:
    "Learn about Yıldız Hotel Cappadocia in Ürgüp, its history, location and facilities.",
  alternates: {
    canonical: `${BASE_URL}/en/about`,
    languages: {
      tr: `${BASE_URL}/about`,
      en: `${BASE_URL}/en/about`,
    },
  },
  openGraph: {
    title: "About Us | Yıldız Hotel Cappadocia",
    description:
      "Learn about Yıldız Hotel Cappadocia in Ürgüp, its history, location and facilities.",
    url: `${BASE_URL}/en/about`,
    siteName: "Yıldız Hotel Cappadocia",
    images: [
      {
        url: `${BASE_URL}/images/logo.png`,
        alt: "Yıldız Hotel Cappadocia logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Yıldız Hotel Cappadocia",
    description:
      "Learn about Yıldız Hotel Cappadocia in Ürgüp, its history, location and facilities.",
    images: [`${BASE_URL}/images/logo.png`],
  },
};

export default function EnglishAboutPage() {
  return (
    <div lang="en">
      <AboutClient locale="en" />
    </div>
  );
}
