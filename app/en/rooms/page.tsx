import type { Metadata } from "next";
import RoomsClient from "../../rooms/RoomsClient";

const BASE_URL = "https://www.yildizhotelcappadocia.com";

export const metadata: Metadata = {
  title: "Rooms in Ürgüp | Jacuzzi and Private Pool Options | Yıldız Hotel",
  description:
    "Explore the seven room options listed by Yıldız Hotel Cappadocia in Ürgüp. Compare rooms with a jacuzzi, Room 105 with a private pool, and Room 106 with twin beds.",
  alternates: {
    canonical: `${BASE_URL}/en/rooms`,
    languages: {
      tr: `${BASE_URL}/rooms`,
      en: `${BASE_URL}/en/rooms`,
    },
  },
  openGraph: {
    title: "Rooms in Ürgüp | Yıldız Hotel Cappadocia",
    description:
      "Explore the room options listed in Ürgüp, including rooms with a jacuzzi, Room 105 with a private pool, and Room 106 with twin beds.",
    url: `${BASE_URL}/en/rooms`,
    siteName: "Yıldız Hotel Cappadocia",
    images: [
      {
        url: `${BASE_URL}/images/otelBahce/resim12.jpeg`,
        width: 1200,
        height: 630,
        alt: "Yıldız Hotel Cappadocia room options",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function EnglishRoomsPage() {
  return (
    <div lang="en">
      <RoomsClient locale="en" />
    </div>
  );
}
