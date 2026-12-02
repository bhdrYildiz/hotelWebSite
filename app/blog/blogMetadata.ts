import type { Metadata } from "next";
import { getLocalizedBlogPostBySlug, type BlogLocale } from "@/app/blog/blogLocale";

const BASE_URL = "https://www.yildizhotelcappadocia.com";

export function getBlogPostMetadata(
  slug: string,
  locale: BlogLocale
): Metadata {
  const post = getLocalizedBlogPostBySlug(slug, locale);
  if (!post) return {};

  const english = locale === "en";
  const url = `${BASE_URL}${english ? "/en" : ""}/blog/${post.slug}`;
  const ogImage = post.coverImage.startsWith("http")
    ? post.coverImage
    : `${BASE_URL}${post.coverImage}`;
  const keywords = Array.from(
    new Set([...(post.tags ?? []), ...(post.categories ?? [])])
  );
  const title = `${post.title} | ${english ? "Yıldız Hotel Cappadocia" : "Yıldız Otel Kapadokya"}`;

  return {
    title,
    description: post.excerpt,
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
        tr: `${BASE_URL}/blog/${post.slug}`,
        en: `${BASE_URL}/en/blog/${post.slug}`,
      },
    },
    openGraph: {
      title,
      description: post.excerpt,
      url,
      siteName: english ? "Yıldız Hotel Cappadocia" : "Yıldız Otel Kapadokya",
      images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
      locale: english ? "en_US" : "tr_TR",
      type: "article",
      publishedTime: post.publishedAt
        ? new Date(post.publishedAt).toISOString()
        : undefined,
      authors: post.author
        ? [post.author]
        : [english ? "Yıldız Hotel Cappadocia" : "Yıldız Otel Kapadokya"],
      section: post.categories?.[0],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.excerpt,
      images: [ogImage],
    },
  };
}
