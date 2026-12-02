import { enBlogPosts } from "@/app/data/enBlogPosts";
import { enHomeContent } from "@/app/data/enHomeContent";
import {
  getAllBlogPosts,
  getBlogPostBySlug,
  type BlogPost,
} from "@/app/data/blogPosts";

export type BlogLocale = "tr" | "en";

function localizeBlogPost(post: BlogPost): BlogPost {
  const summary =
    enHomeContent.blog.posts[
      post.slug as keyof typeof enHomeContent.blog.posts
    ];
  const article = enBlogPosts[post.slug];

  if (!summary || !article) {
    throw new Error(`Missing English blog translation for "${post.slug}".`);
  }

  return {
    ...post,
    ...summary,
    ...article,
  };
}

export function getLocalizedBlogPosts(locale: BlogLocale): BlogPost[] {
  const posts = getAllBlogPosts();
  return locale === "en" ? posts.map(localizeBlogPost) : posts;
}

export function getLocalizedBlogPostBySlug(
  slug: string,
  locale: BlogLocale
): BlogPost | undefined {
  const post = getBlogPostBySlug(slug);
  if (!post) return undefined;
  return locale === "en" ? localizeBlogPost(post) : post;
}
