import type { Metadata } from "next";
import KvkkContent from "./KvkkContent";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni | Yıldız Otel Kapadokya",
  description: "Yıldız Otel Kapadokya KVKK kapsamında kişisel veri işleme ve başvuru bilgileri.",
  alternates: {
    canonical: "https://www.yildizhotelcappadocia.com/kvkk",
    languages: {
      tr: "https://www.yildizhotelcappadocia.com/kvkk",
      en: "https://www.yildizhotelcappadocia.com/en/kvkk",
    },
  },
};

export default function KvkkPage() {
  return <KvkkContent />;
}
