import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
    title: "Hakkımızda | Yıldız Hotel Cappadocia - Ürgüp",
    description:
        "Yıldız Hotel Cappadocia, Ürgüp, Nevşehir'de yer alır. Web sitesinde listelenen oda seçeneklerini inceleyin ve konaklamanız hakkında bilgi alın.",
    keywords: [
        "kapadokya otel",
        "ürgüp otelleri",
        "nevşehir otelleri",
        "yıldız otel kapadokya",
        "yıldız otel ürgüp",
    ],
    alternates: {
        canonical: "https://www.yildizhotelcappadocia.com/about",
        languages: {
            tr: "https://www.yildizhotelcappadocia.com/about",
            en: "https://www.yildizhotelcappadocia.com/en/about",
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
        title: "Hakkımızda | Yıldız Otel Kapadokya",
        description:
            "Yıldız Hotel Cappadocia'nın Ürgüp'te listelenen oda seçeneklerini ve konaklama bilgilerini inceleyin.",
        url: "https://www.yildizhotelcappadocia.com/about",
        siteName: "Yıldız Otel Kapadokya",
        images: [
            {
                url: "https://www.yildizhotelcappadocia.com/images/logo.png",
                alt: "Yıldız Otel Kapadokya logosu",
            },
        ],
        locale: "tr_TR",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Hakkımızda | Yıldız Otel Kapadokya",
        description:
            "Yıldız Hotel Cappadocia, Ürgüp, Nevşehir'de yer alır. Oda seçeneklerini inceleyin.",
        images: ["https://www.yildizhotelcappadocia.com/images/logo.png"],
    },
};

export default function AboutPage() {
    return <AboutClient />;
}
