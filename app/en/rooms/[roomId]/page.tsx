import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RoomDetailClient from "../../../rooms/[roomId]/RoomDetailClient";
import { rooms } from "@/app/data/rooms";
import { enHomeContent } from "@/app/data/enHomeContent";

const BASE_URL = "https://www.yildizhotelcappadocia.com";

type PageParams = { roomId: string };

export function generateStaticParams() {
  return rooms.map((room) => ({ roomId: room.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { roomId } = await params;
  const room = rooms.find((item) => item.id === roomId);
  const englishRoom =
    enHomeContent.rooms.detailsByRoom[
      roomId as keyof typeof enHomeContent.rooms.detailsByRoom
    ];

  if (!room || !englishRoom) return {};

  const url = `${BASE_URL}/en/rooms/${room.id}`;
  const title = `${englishRoom.name} | Rooms in Ürgüp - Yıldız Hotel Cappadocia`;
  const description =
    englishRoom.description.length > 157
      ? `${englishRoom.description.slice(0, 157)}...`
      : englishRoom.description;
  const imagePath = room.images[0] ?? "/images/logo.png";
  const image = imagePath.startsWith("/")
    ? `${BASE_URL}${imagePath}`
    : `${BASE_URL}/${imagePath}`;

  return {
    title,
    description,
    keywords: ["Cappadocia hotel room", "Ürgüp hotel room", englishRoom.name],
    alternates: {
      canonical: url,
      languages: {
        tr: `${BASE_URL}/rooms/${room.id}`,
        en: url,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Yıldız Hotel Cappadocia",
      images: [{ url: image, width: 1200, height: 630, alt: englishRoom.name }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function EnglishRoomPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { roomId } = await params;
  const room = rooms.find((item) => item.id === roomId);
  const englishRoom =
    enHomeContent.rooms.detailsByRoom[
      roomId as keyof typeof enHomeContent.rooms.detailsByRoom
    ];

  if (!room || !englishRoom) notFound();

  return (
    <div lang="en">
      <RoomDetailClient roomId={roomId} locale="en" />
    </div>
  );
}
