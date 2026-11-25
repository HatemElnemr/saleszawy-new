export const queryKeys = {
  plans: {
    all: ["plans"] as const,
    byCurrency: (currency: string) => ["plans", { currency }] as const,
  },
  posts: {
    all: ["posts"] as const,
    list: (params?: { category?: string; page?: number }) =>
      ["posts", "list", params ?? {}] as const,
    detail: (slug: string) => ["posts", "detail", slug] as const,
  },
  faqs: {
    all: ["faqs"] as const,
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
} as const;