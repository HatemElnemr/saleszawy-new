export const queryKeys = {
  plans: {
    all: ["plans"] as const,
    byCurrency: (currency: string) => ["plans", { currency }] as const,
  },
  posts: {
    all: ["posts"] as const,
    list: (params?: {
      category?: string;
      page?: number;
      limit?: number;
    }) =>
      ["posts", "list", params ?? {}] as const,
    detail: (slug: string) => ["posts", "detail", slug] as const,
    comments: (post: string | number) => ["posts", "comments", post] as const,
  },
  faqs: {
    all: ["faqs"] as const,
    list: (group?: string) => ["faqs", { group: group ?? "all" }] as const,
  },
  leads: {
    all: ["leads"] as const,
  },
  soli: {
    all: ["soli"] as const,
  },
  layout: {
    all: ["layout"] as const,
  },
  pages: {
    all: ["pages"] as const,
    block: (slug: string, blockKey: string) =>
      ["pages", slug, "blocks", blockKey] as const,
  },
  docs: {
    all: ["docs"] as const,
    tree: ["docs", "tree"] as const,
    search: (query: string) => ["docs", "search", query] as const,
  },
  features: {
    all: ["features"] as const,
    byGroup: (group: string) => ["features", { group }] as const,
    detail: (slug: string) => ["features", "detail", slug] as const,
  },
  auth: {
    profile: ["auth", "profile"] as const,
  },
} as const;
