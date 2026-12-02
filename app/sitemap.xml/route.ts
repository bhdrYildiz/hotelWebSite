import { rooms } from "@/app/data/rooms";
import { tours } from "@/app/data/tours";
import { blogPosts } from "@/app/data/blogPosts";

const SITE_ORIGIN = "https://www.yildizhotelcappadocia.com";

function escapeXml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

type UrlEntry = {
  loc: string;
  changefreq?:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority?: number;
};

export async function GET() {
  const staticEntries: UrlEntry[] = [
    { loc: "/", changefreq: "weekly", priority: 1.0 },
    { loc: "/en", changefreq: "weekly", priority: 1.0 },
    { loc: "/about", changefreq: "monthly", priority: 0.6 },
    { loc: "/en/about", changefreq: "monthly", priority: 0.6 },
    { loc: "/rooms", changefreq: "weekly", priority: 0.9 },
    { loc: "/en/rooms", changefreq: "weekly", priority: 0.9 },
    { loc: "/en/tours", changefreq: "weekly", priority: 0.8 },
    { loc: "/en/gallery", changefreq: "monthly", priority: 0.6 },
    { loc: "/contact", changefreq: "yearly", priority: 0.5 },
    { loc: "/en/contact", changefreq: "yearly", priority: 0.5 },
    { loc: "/reservation", changefreq: "weekly", priority: 0.7 },
    { loc: "/en/reservation", changefreq: "weekly", priority: 0.7 },
    { loc: "/kvkk", changefreq: "yearly", priority: 0.3 },
    { loc: "/en/kvkk", changefreq: "yearly", priority: 0.3 },
    { loc: "/cerez-politikasi", changefreq: "yearly", priority: 0.3 },
    { loc: "/en/cookie-policy", changefreq: "yearly", priority: 0.3 },
  ];

  const roomEntries: UrlEntry[] = rooms.flatMap((room) => [
    {
      loc: `/rooms/${room.id}`,
      changefreq: "monthly" as const,
      priority: 0.8,
    },
    {
      loc: `/en/rooms/${room.id}`,
      changefreq: "monthly" as const,
      priority: 0.8,
    },
  ]);

  const otherEntries: UrlEntry[] = [
    { loc: "/tours", changefreq: "weekly", priority: 0.8 },
    { loc: "/gallery", changefreq: "monthly", priority: 0.6 },
    { loc: "/blog", changefreq: "weekly", priority: 0.7 },
    { loc: "/en/blog", changefreq: "weekly", priority: 0.7 },
    ...tours.flatMap((tour) => [
      {
        loc: `/tours/${tour.id}`,
        changefreq: "monthly" as const,
        priority: 0.7,
      },
      {
        loc: `/en/tours/${tour.id}`,
        changefreq: "monthly" as const,
        priority: 0.7,
      },
    ]),
    ...blogPosts.flatMap((post) => [
      {
        loc: `/blog/${post.slug}`,
        changefreq: "yearly" as const,
        priority: 0.6,
      },
      {
        loc: `/en/blog/${post.slug}`,
        changefreq: "yearly" as const,
        priority: 0.6,
      },
    ]),
  ];

  const allEntries = [...staticEntries, ...roomEntries, ...otherEntries];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries
  .map((entry) => {
    const loc = escapeXml(`${SITE_ORIGIN}${entry.loc}`);
    const changefreq = entry.changefreq
      ? `\n    <changefreq>${entry.changefreq}</changefreq>`
      : "";
    const priority =
      typeof entry.priority === "number"
        ? `\n    <priority>${entry.priority.toFixed(1)}</priority>`
        : "";

    return `  <url>
    <loc>${loc}</loc>${changefreq}${priority}
  </url>`;
  })
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
