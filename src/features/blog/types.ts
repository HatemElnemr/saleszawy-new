import type { CommentDto } from "@/lib/api";

export interface BlogPost {
  title: string;
  slug: string;
  category: string;
  categorySlug?: string;
  readTime: string;
  date: string;
  excerpt: string;
  image: string;
  author: string;
  authorTitle?: string;
  tags?: string[];
  content?: string;
  views?: number;
  sections?: Array<{
    id: string;
    title: string;
    body: string;
  }>;
}

export interface BlogCategory {
  name: string;
  slug: string;
  count: number;
  active?: boolean;
}

export interface CommentState {
  success?: boolean;
  message?: string;
  comment?: CommentDto;
}
