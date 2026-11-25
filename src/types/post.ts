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
  title: string;
  slug: string;
  category: string;
  category_slug?: string;
  read_time: string;
  published_at: string;
  excerpt: string;
  image_url: string;
  author_name: string;
  author_title?: string;
  views?: number;
  content: string;
  tags: string[];
  sections?: PostSection[];
}