import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LuBookOpen,
  LuNewspaper,
  LuFolderOpen,
  LuClock3,
  LuTags,
  LuRocket,
  LuChevronLeft,
  LuSparkles,
} from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/config/site";
import { getPosts } from "@/lib/api";
import { toBlogPost } from "@/features/blog/utils/post-mappers";
import type { BlogCategory } from "@/features/blog/types";
import { BlogFilters } from "@/features/blog/components/BlogFilters.client";
import { BlogSearchWidget } from "@/features/blog/components/BlogSearchWidget.client";
import { FeaturedPostCard } from "@/features/blog/components/FeaturedPostCard";
import { ArticleCard } from "@/features/blog/components/ArticleCard";

export const metadata: Metadata = {
  title: "مدونة سيلزواي للمبيعات الحديثة | بنك المعرفة وأتمتة المبيعات",
  description:
    "أحدث المقالات، دراسات الحالة، وتكتيكات أتمتة المبيعات والذكاء الاصطناعي لمساعدتك في بناء منظومة بيع لا تتوقف.",
  alternates: {
    canonical: "/blog",
  },
};

export interface BlogPageProps {
  searchParams: Promise<{
    "filter[category]"?: string;
    q?: string;
  }>;
}

function BlogPageSkeleton() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background pt-24 pb-20 text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 border-b border-border pb-8">
          <div className="h-6 w-40 animate-pulse rounded-full bg-muted" />
          <div className="mt-4 h-12 w-2/3 max-w-lg animate-pulse rounded-xl bg-muted" />
          <div className="mt-3 h-4 w-full max-w-xl animate-pulse rounded bg-muted/70" />
        </div>
        <div className="h-10 w-full max-w-md animate-pulse rounded-full bg-muted/70" />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-80 animate-pulse rounded-3xl border bg-card/60"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BlogPage({ searchParams }: BlogPageProps) {
  return (
    <Suspense fallback={<BlogPageSkeleton />}>
      <BlogPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function BlogPageContent({ searchParams }: BlogPageProps) {
  const resolved = await searchParams;
  const currentCategory = resolved["filter[category]"] || "all";
  const searchQuery = resolved.q?.trim() || "";
  const postsResponse = await getPosts({
    category: currentCategory === "all" ? undefined : currentCategory,
  });
  const posts = postsResponse.posts.map(toBlogPost);
  const categories: BlogCategory[] = [
    {
      name: "جميع المقالات",
      slug: "all",
      count:
        postsResponse.categories.reduce(
          (total, category) => total + category.posts_count,
          0,
        ) || posts.length,
    },
    ...postsResponse.categories.map((category) => ({
      name: category.name,
      slug: category.slug,
      count: category.posts_count,
    })),
  ];
  const featuredPostDto = postsResponse.posts.find((post) => post.is_featured);
  const featuredPost = featuredPostDto
    ? toBlogPost(featuredPostDto)
    : undefined;
  const matchesSearch = (post: (typeof posts)[number]) =>
    !searchQuery ||
    post.title.toLocaleLowerCase().includes(searchQuery.toLocaleLowerCase()) ||
    post.excerpt
      .toLocaleLowerCase()
      .includes(searchQuery.toLocaleLowerCase()) ||
    post.tags?.some((tag) =>
      tag.toLocaleLowerCase().includes(searchQuery.toLocaleLowerCase()),
    );
  const showFeatured = Boolean(featuredPost && matchesSearch(featuredPost));
  const filteredArticles = posts.filter(
    (post) => post.slug !== featuredPost?.slug && matchesSearch(post),
  );
  const recentPosts = posts.slice(0, 4);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background pt-24 pb-20 text-foreground selection:bg-primary selection:text-primary-foreground">
      <div className="pointer-events-none absolute inset-x-0 top-16 -z-10 h-125 bg-sky" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 flex flex-col justify-between gap-6 border-b border-border pb-8 text-center md:flex-row md:items-end md:text-right">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1 text-xs font-bold text-primary">
              <LuBookOpen className="text-teal" />
              بنك المعرفة واستراتيجيات المبيعات
            </span>
            <h1 className="text-3xl font-black tracking-tight text-heading sm:text-4xl lg:text-5xl">
              مدونة{" "}
              <span className="text-gradient-brand">
                سيلزواي للمبيعات الحديثة
              </span>
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              أحدث المقالات، دراسات الحالة، وتكتيكات أتمتة المبيعات والذكاء
              الاصطناعي لمساعدتك في بناء منظومة بيع لا تتوقف.
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 text-xs md:justify-end">
            <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-card px-4 py-2.5 shadow-card">
              <LuNewspaper className="text-base text-primary" />
              <div>
                <div className="text-sm font-black text-heading">
                  {categories[0].count}
                </div>
                <div className="text-[10px] text-muted-foreground">
                  مقال متخصص
                </div>
              </div>
            </div>
          </div>
        </header>

        <BlogFilters
          categories={categories}
          currentCategory={currentCategory}
        />

        {showFeatured && featuredPost && (
          <FeaturedPostCard post={featuredPost} />
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {filteredArticles.length === 0 && !showFeatured ? (
              <div className="rounded-3xl border border-dashed bg-card/60 p-12 text-center text-muted-foreground">
                لا توجد مقالات مطابقة لبحثك في هذا القسم.
              </div>
            ) : filteredArticles.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {filteredArticles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            ) : null}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <BlogSearchWidget key={searchQuery} currentQuery={searchQuery} />

            <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-heading">
                <LuFolderOpen className="text-primary" />
                أقسام وتصنيفات المدونة
              </h3>
              <div className="space-y-1.5">
                {categories.slice(1).map((category) => {
                  const params = new URLSearchParams({
                    "filter[category]": category.slug,
                  });
                  if (searchQuery) params.set("q", searchQuery);
                  return (
                    <Link
                      key={category.slug}
                      href={`/blog?${params.toString()}`}
                      className="group flex items-center justify-between rounded-xl p-2.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-heading"
                    >
                      <span className="flex items-center gap-2">
                        <LuChevronLeft className="text-[9px] text-muted-foreground transition-colors group-hover:text-primary rtl:rotate-180" />
                        <span>{category.name}</span>
                      </span>
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold text-muted-foreground group-hover:bg-primary-soft group-hover:text-primary">
                        {category.count}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-brand-soft bg-card p-6 text-center shadow-card">
              <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-2xl bg-gradient-brand text-xl text-primary-foreground shadow-glow-primary">
                <LuRocket />
              </div>
              <h3 className="mb-2 text-base font-black text-heading">
                جرب سيلزواي مجاناً
              </h3>
              <p className="mb-4 text-xs leading-relaxed text-muted-foreground">
                ضاعف مبيعات شركتك مع صائد العملاء B2B ومساعد الواتساب الذكي Soli
                AI.
              </p>
              <Button asChild variant="brand" size="lg" className="w-full">
                <Link
                  href="https://saleszawy.com/register-company"
                  target="_blank"
                  rel="noreferrer"
                >
                  ابدأ تجربتك المجانية (3 أيام)
                </Link>
              </Button>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-heading">
                <LuClock3 className="text-primary" />
                أحدث المقالات
              </h3>
              <div className="space-y-3">
                {recentPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex items-center gap-3"
                  >
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-border bg-muted">
                      <Image
                        src={post.image}
                        alt={post.title}
                        width={56}
                        height={56}
                        sizes="56px"
                        loading="eager"
                        className="size-full object-cover transition-transform group-hover:scale-110"
                      />
                    </div>
                    <div className="grow">
                      <h4 className="line-clamp-2 text-xs font-bold leading-relaxed text-heading transition-colors group-hover:text-primary">
                        {post.title}
                      </h4>
                      <div className="mt-1 text-[10px] text-muted-foreground">
                        {post.date}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-heading">
                <LuTags className="text-primary" />
                الوسوم الأكثر بحثاً
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {postsResponse.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blog?q=${encodeURIComponent(tag)}`}
                    className="rounded-lg border border-border bg-muted px-2.5 py-1 text-[11px] font-bold text-muted-foreground transition-colors hover:bg-primary-soft hover:text-primary"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section className="relative z-10 mt-24 border-t border-border bg-gradient-brand-soft px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-primary/20 bg-card p-8 text-center shadow-float md:p-12">
          <div className="pointer-events-none absolute -right-20 -bottom-20 size-64 rounded-full bg-primary-soft blur-3xl" />
          <div className="pointer-events-none absolute -top-20 -left-20 size-64 rounded-full bg-teal-soft blur-3xl" />
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1.5 text-xs font-bold text-primary">
            <LuSparkles className="text-teal" />
            نظام تشغيل المبيعات المتكامل
          </span>
          <h2 className="mb-4 text-2xl font-black text-heading sm:text-3xl md:text-4xl">
            هل أنت مستعد لمضاعفة مبيعات شركتك وأتمتة محادثات الواتساب؟
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            انضم للشركات التي تستخدم سيلزواي لصيد العملاء المستهدفين، إسنادهم
            لمساعد Soli AI الذكي، وإغلاق الصفقات بأعلى معدل تحويل.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              variant="brand"
              size="xl"
              className="h-auto min-h-14 w-full whitespace-normal px-3 py-3 text-sm leading-5 sm:h-14 sm:w-auto sm:whitespace-nowrap sm:px-8 sm:py-0 sm:text-base"
            >
              <Link
                href="https://saleszawy.com/register-company"
                target="_blank"
                rel="noreferrer"
              >
                <LuRocket /> ابدأ تجربتك المجانية الآن (3 أيام مجاناً)
              </Link>
            </Button>
            <Button
              asChild
              variant="soft"
              size="xl"
              className="w-full sm:w-auto"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                تحدث مع مستشار مبيعات
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
