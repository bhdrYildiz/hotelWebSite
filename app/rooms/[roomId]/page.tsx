import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RoomDetailClient from "./RoomDetailClient";
import { rooms } from "@/app/data/rooms";

const BASE_URL = "https://www.yildizhotelcappadocia.com";

type PageParams = { roomId: string };

const roomSeoMap: Record<string, {
    title: string;
    description: string;
    keywords: string[];
}> = {
    "room-105": {
        title: "Özel Havuzlu Oda 105 | Yıldız Otel Ürgüp",
        description: "Ürgüp'teki 45 m² oda 105'te odaya ait özel havuz bulunur. Büyük yatak, klima, Wi-Fi, akıllı TV, minibar ve oturma grubu özelliklerini inceleyin.",
        keywords: ["kapadokya özel havuzlu oda", "ürgüp özel havuzlu oda", "yıldız otel oda 105", "kapadokya king suit"],
    },
    "room-301": {
        title: "Özel Teraslı Jakuzili King Suit | Ürgüp Manzaralı - Yıldız Otel Kapadokya",
        description: "Ürgüp Kayakapı manzaralı özel terasta kahvaltı keyfi, odaya ait jakuzide dinlenme. King size yatak, akıllı TV, minibar, oturma grubu. Kapadokya'da romantik ve sakin konaklama.",
        keywords: ["kapadokya teraslı oda", "ürgüp manzaralı jakuzili suit", "kapadokya jakuzili king suit", "ürgüp romantik oda", "kapadokya teraslı suit"],
    },
    "room-103": {
        title: "Jakuzili Balkonlu Suit | Bahçe Manzaralı Oda Ürgüp - Yıldız Otel Kapadokya",
        description: "Bahçe manzaralı özel balkonlu jakuzili suit. Balkonda kahvaltı yapın, jakuzide günün yorgunluğunu atın. King size yatak, özel aydınlatma, akıllı TV, minibar, klima. Ürgüp merkezde lüks konaklama.",
        keywords: ["kapadokya balkonlu jakuzili oda", "ürgüp bahçe manzaralı oda", "kapadokya suit oda balkon", "ürgüp jakuzili balkonlu oda", "kapadokya lüks suite"],
    },
    "room-202": {
        title: "Jakuzili Oda 202 | Yıldız Otel Ürgüp",
        description: "Ürgüp'teki 40 m² oda 202'de jakuzi oda içinde yer alır. Büyük yatak, Wi-Fi, TV, banyo, minibar ve oda servisi özelliklerini inceleyin.",
        keywords: ["kapadokya jakuzili oda", "ürgüp jakuzili oda", "yıldız otel oda 202", "kapadokya oda 202"],
    },
    "room-203": {
        title: "Jakuzili Oda 203 | Yıldız Otel Ürgüp",
        description: "Ürgüp'teki 35 m² oda 203'te jakuzi banyo bölümündedir. Büyük yatak, TV, banyo, minibar ve oda servisi özelliklerini inceleyin.",
        keywords: ["kapadokya jakuzili oda", "ürgüp jakuzili oda", "jakuzili oda 203", "kapadokya oda 203"],
    },
    "room-104": {
        title: "Deluxe Taş Oda | Doğal Taş Mimarili 3 Kişilik Oda Ürgüp - Yıldız Otel",
        description: "Doğal taşın serinliğinde 3 kişilik deluxe oda. Sabahları kuş sesleriyle uyanın — akıllı TV, minibar, oturma grubu, kahvaltı dahil. Ürgüp'te aile ve arkadaş grubu konaklaması için ideal.",
        keywords: ["kapadokya taş oda", "ürgüp doğal taş oda", "kapadokya 3 kişilik oda", "ürgüp aile odası", "kapadokya deluxe taş oda"],
    },
    "room-106": {
        title: "Twin Taş Oda | İki Ayrı Yataklı Oda Kapadokya - Yıldız Otel Ürgüp",
        description: "Kapadokya'da arkadaş veya kardeş konaklaması için twin yatak düzenli taş oda. İki ayrı tek kişilik yatak, akıllı TV, minibar, oturma grubu. Ürgüp merkezde twin oda seçeneği.",
        keywords: ["kapadokya twin oda", "ürgüp iki ayrı yataklı oda", "kapadokya taş twin oda", "ürgüp arkadaş konaklaması", "kapadokya iki kişilik ayrı yatak"],
    },
};

export function generateStaticParams() {
    return rooms.map((r) => ({ roomId: r.id }));
}

export async function generateMetadata(
    { params }: { params: Promise<PageParams> }
): Promise<Metadata> {
    const { roomId } = await params;
    const room = rooms.find((r) => r.id === roomId);
    if (!room) return {};

    const seo = roomSeoMap[roomId];
    const url = `${BASE_URL}/rooms/${room.id}`;
    const ogImage = room.images?.[0]
        ? `${BASE_URL}${room.images[0].startsWith("/") ? room.images[0] : `/${room.images[0]}`}`
        : `${BASE_URL}/images/logo.png`;

    const title = seo?.title ?? `${room.name} | Yıldız Otel Kapadokya - Ürgüp`;
    const description = seo?.description ?? (
        (room.description?.length ?? 0) > 157
            ? `${room.description.slice(0, 157)}...`
            : room.description || "Ürgüp'te Yıldız Otel Kapadokya oda detaylarını inceleyin."
    );
    const keywords = seo?.keywords ?? [
        "kapadokya otel odası",
        "ürgüp otel odası",
        "yıldız otel kapadokya",
        room.name,
    ];

    return {
        title,
        description,
        keywords,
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
            canonical: url,
            languages: {
                tr: url,
                en: `${BASE_URL}/en/rooms/${room.id}`,
            },
        },
        openGraph: {
            title: seo?.title ?? `${room.name} | Yıldız Otel Kapadokya`,
            description,
            url,
            siteName: "Yıldız Otel Kapadokya",
            images: [{ url: ogImage, width: 1200, height: 630, alt: room.name }],
            locale: "tr_TR",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: seo?.title ?? `${room.name} | Yıldız Otel Kapadokya`,
            description,
            images: [ogImage],
        },
    };
}

export default async function RoomPage({
    params,
}: {
    params: Promise<PageParams>;
}) {
    const { roomId } = await params;
    const room = rooms.find((r) => r.id === roomId);
    if (!room) notFound();

    return <RoomDetailClient roomId={roomId} />;
}