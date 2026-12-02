import type { Metadata } from "next";
import CookiePolicyClient from "./CookiePolicyClient";

const BASE_URL = "https://www.yildizhotelcappadocia.com";

export const metadata: Metadata = {
  title: "Çerez Politikası | Yıldız Otel Kapadokya",
  description:
    "Yıldız Otel Kapadokya web sitesinde kullanılan çerezler, Google Analytics ve çerez tercihlerinizi yönetme hakkında bilgi alın.",
  alternates: {
    canonical: `${BASE_URL}/cerez-politikasi`,
    languages: {
      tr: `${BASE_URL}/cerez-politikasi`,
      en: `${BASE_URL}/en/cookie-policy`,
    },
  },
};

export default function CookiePolicyPage() {
  return <CookiePolicyClient />;
}
