import { getAllBlogPosts } from "@/app/data/blogPosts";
import BlogPostContent from "@/app/blog/BlogPostContent";
import { getBlogPostMetadata } from "@/app/blog/blogMetadata";

type PageParams = { slug: string };

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { slug } = await params;
  return getBlogPostMetadata(slug, "en");
}

export default async function EnglishBlogPostPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { slug } = await params;
  return <BlogPostContent slug={slug} locale="en" />;
}
