import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { SITE_URL } from "@/config/site";
import { getPosts } from "@/lib/api";

const publicRoutes = [
  "/",
  "/about",
  "/features",
  "/pricing",
  "/blog",
  "/docs",
  "/docs/ai-features",
  "/docs/ai-features/agent",
  "/docs/ai-features/analysis",
  "/docs/ai-features/recommendations",
  "/docs/analytics",
  "/docs/api",
  "/docs/crm",
  "/docs/crm/database",
  "/docs/crm/deals",
  "/docs/crm/segments",
  "/docs/faq",
  "/docs/integrations",
  "/docs/integrations/email",
  "/docs/integrations/whatsapp",
  "/docs/introduction",
  "/docs/messaging",
  "/docs/messaging/auto-reply",
  "/docs/messaging/channels",
  "/docs/messaging/templates",
  "/docs/notifications",
  "/docs/pricing",
  "/docs/quickstart",
  "/docs/quickstart/first-chat",
  "/docs/quickstart/register",
  "/docs/quickstart/setup",
  "/docs/security",
  "/docs/settings",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const { posts } = await getPosts();

  const staticEntries: MetadataRoute.Sitemap = publicRoutes.map((route) => ({
    url: new URL(route, SITE_URL).toString(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/blog" ? 0.8 : 0.6,
  }));
  const postEntries: MetadataRoute.Sitemap = posts.map((post) => {
    const publishedAt = new Date(post.published_at);

    return {
      url: new URL(
        `/blog/${encodeURIComponent(post.slug)}`,
        SITE_URL,
      ).toString(),
      changeFrequency: "monthly",
      priority: 0.7,
      ...(Number.isNaN(publishedAt.getTime())
        ? {}
        : { lastModified: publishedAt }),
    };
  });

  return [...staticEntries, ...postEntries];
}
