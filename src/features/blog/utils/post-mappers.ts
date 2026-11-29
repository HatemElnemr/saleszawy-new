import blogImage from "@/assets/blogImg.jpg";
import { axiosInstance } from "@/lib/api/axios.client";
import type { BlogPost } from "../types";
import type { PostApiDto } from "@/types/post";

export function toBlogPost(post: PostApiDto): BlogPost {
  const publishedDate = new Date(post.published_at);

  return {
    title: post.title,
    slug: post.slug,
    category: post.category.name,
    categorySlug: post.category.slug,
    readTime: `${post.reading_time} دقائق قراءة`,
    date: Number.isNaN(publishedDate.getTime())
      ? post.published_at
      : new Intl.DateTimeFormat("ar-EG", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }).format(publishedDate),
    excerpt: post.excerpt,
    image: resolvePostCover(post.cover),
    author: post.author.name,
    ...(post.author.title ? { authorTitle: post.author.title } : {}),
    tags: post.tags,
    ...(post.content !== undefined ? { content: post.content } : {}),
  };
}

export function resolvePostCover(cover: string | null): string {
  if (!cover) {
    return blogImage.src;
  }

  try {
    return new URL(cover, axiosInstance.defaults.baseURL).toString();
  } catch {
    return cover;
  }
}
