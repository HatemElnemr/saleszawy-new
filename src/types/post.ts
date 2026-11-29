export interface PostSection {
  id: string;
  title: string;
  body: string;
}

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
  views?: number;
  content?: string;
  tags?: string[];
  sections?: PostSection[];
}

export interface BlogCategory {
  name: string;
  slug: string;
  count: number;
  active?: boolean;
}

export interface PostApiDto {
  id: string | number;
  category: {
    id: string | number;
    name: string;
    slug: string;
  };
  author: {
    name: string;
    title: string | null;
  };
  title: string;
  slug: string;
  excerpt: string;
  cover: string | null;
  reading_time: number;
  is_featured: boolean;
  tags: string[];
  published_at: string;
  content?: string;
  seo?: {
    title: string | null;
    description: string | null;
  };
}

export interface PostsListResponse {
  categories: Array<{
    id: string | number;
    name: string;
    slug: string;
    posts_count: number;
  }>;
  tags: string[];
  posts: PostApiDto[];
}