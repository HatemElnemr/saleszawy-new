export interface DocsArticleSummary {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  version?: string;
}

export interface DocsTreeSection {
  id: number;
  title: string;
  slug: string;
  icon?: string | null;
  articles?: DocsArticleSummary[];
  children?: DocsTreeSection[];
}

export interface DocsSearchResult {
  id: number;
  title: string;
  slug: string;
  snippet: string;
  section: {
    title: string;
    slug: string;
  };
}

export interface DocsArticle extends DocsArticleSummary {
  content: string;
  version: string;
  section: {
    id: number;
    title: string;
    slug: string;
  };
  published_at: string;
  updated_at: string;
}
