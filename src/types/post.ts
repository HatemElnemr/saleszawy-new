export interface BlogPost {
  title: string;
  slug: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  image: string;
  author: string;
  authorTitle?: string;
  content?: string;
  tags?: string[];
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
  read_time: string;
  published_at: string;
  excerpt: string;
  image_url: string;
  author_name: string;
  author_title?: string;
  content: string;
  tags: string[];
}
