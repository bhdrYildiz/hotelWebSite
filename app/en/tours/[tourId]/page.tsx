import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TourDetailClient from "../../../tours/[tourId]/TourDetailClient";
import { getTourById, tours } from "@/app/data/tours";
import { enHomeContent } from "@/app/data/enHomeContent";

const BASE_URL = "https://www.yildizhotelcappadocia.com";

type PageParams = { tourId: string };

export function generateStaticParams() {
  return tours.map((tour) => ({ tourId: tour.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { tourId } = await params;
  const tour = getTourById(tourId);
  const englishTour =
    enHomeContent.tours.listingPage.tours[
      tourId as keyof typeof enHomeContent.tours.listingPage.tours
    ];

  if (!tour || !englishTour) return {};

  const url = `${BASE_URL}/en/tours/${tour.id}`;
  const title = `${enHomeContent.tours.titles[tourId as keyof typeof enHomeContent.tours.titles]} | Cappadocia Tour | Yıldız Hotel`;
  const description =
    englishTour.description.length > 157
      ? `${englishTour.description.slice(0, 157)}...`
      : englishTour.description;
  const imagePath = tour.gallery[0] ?? tour.image;
  const image = imagePath.startsWith("http")
    ? imagePath
    : `${BASE_URL}${imagePath}`;

  return {
    title,
    description,
    keywords: [
      "Cappadocia tour",
      "Cappadocia activities",
      enHomeContent.tours.titles[tourId as keyof typeof enHomeContent.tours.titles],
    ],
    robots: {
      index: true,
      follow: true,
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
        tr: `${BASE_URL}/tours/${tour.id}`,
        en: url,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Yıldız Hotel Cappadocia",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: enHomeContent.tours.titles[
            tourId as keyof typeof enHomeContent.tours.titles
          ],
        },
      ],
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

export default async function EnglishTourPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { tourId } = await params;
  const tour = getTourById(tourId);
  const englishTour =
    enHomeContent.tours.listingPage.tours[
      tourId as keyof typeof enHomeContent.tours.listingPage.tours
    ];

  if (!tour || !englishTour) notFound();

  return (
    <div lang="en">
      <TourDetailClient tourId={tourId} locale="en" />
    </div>
  );
}
