import type { Metadata } from "next";
import RoomsClient from "./RoomsClient";

export const metadata: Metadata = {
    title: "Ürgüp'te Odalar | Jakuzili ve Özel Havuzlu Seçenekler | Yıldız Hotel",
    description:
        "Yıldız Hotel Cappadocia'nın Ürgüp'te listelenen yedi oda seçeneğini inceleyin. Jakuzi bulunan odaları, özel havuzu olan oda 105'i ve iki ayrı yataklı oda 106'yı karşılaştırın.",
    keywords: [
        "Ürgüp otel odaları",
        "Ürgüp jakuzili oda",
        "Ürgüp özel havuzlu oda",
        "Kapadokya otel odaları",
        "Yıldız Hotel Cappadocia",
    ],
    alternates: {
        canonical: "https://www.yildizhotelcappadocia.com/rooms",
        languages: {
            tr: "https://www.yildizhotelcappadocia.com/rooms",
            en: "https://www.yildizhotelcappadocia.com/en/rooms",
        },
    },
    openGraph: {
        title: "Ürgüp'te Odalar | Yıldız Hotel Cappadocia",
        description:
            "Ürgüp'te listelenen yedi oda seçeneğini, jakuzi bulunan odaları ve özel havuzlu oda 105'i inceleyin.",
        url: "https://www.yildizhotelcappadocia.com/rooms",
        siteName: "Yıldız Hotel Cappadocia",
        images: [
            {
                url: "https://www.yildizhotelcappadocia.com/images/otelBahce/resim12.jpeg",
                width: 1200,
                height: 630,
                alt: "Yıldız Hotel Cappadocia oda seçenekleri",
            },
        ],
        locale: "tr_TR",
        type: "website",
    },
};

export default function RoomsPage() {
    return <RoomsClient />;
}
