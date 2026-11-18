import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LuBookOpen,
  LuNewspaper,
  LuUsers,
  LuFolderOpen,
  LuClock3,
  LuTags,
  LuRocket,
  LuChevronLeft,
  LuSparkles,
} from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/config/site";
import {
  CATEGORIES,
  FEATURED_POST,
  ARTICLES,
  POPULAR_TAGS,
} from "@/features/blog/data/articles";
import { BlogFilters } from "@/features/blog/components/BlogFilters.client";
import { BlogSearchWidget } from "@/features/blog/components/BlogSearchWidget.client";
import { FeaturedPostCard } from "@/features/blog/components/FeaturedPostCard";
import { ArticleCard } from "@/features/blog/components/ArticleCard";

export const metadata: Metadata = {
  title: "مدونة سيلزواي للمبيعات الحديثة | بنك المعرفة وأتمتة المبيعات",
  description:
    "أحدث المقالات، دراسات الحالة، وتكتيكات أتمتة المبيعات والذكاء الاصطناعي لمساعدتك في بناء منظومة بيع لا تتوقف.",
};

export interface BlogPageProps {
  searchParams: Promise<{ category?: string; q?: string }>;
}

async function BlogListContent({ searchParams }: BlogPageProps) {
  const resolved = await searchParams;
  const currentCategory = resolved.category || "all";
  const searchQuery = resolved.q || "";

  const filteredArticles = ARTICLES.filter((art) => {
    const matchesCategory =
      currentCategory === "all" ||
      art.categorySlug === currentCategory ||
      art.category.includes(currentCategory);

    const matchesSearch =
      !searchQuery ||
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {/* Category Tabs Navigation */}
      <BlogFilters
        categories={CATEGORIES}
        currentCategory={currentCategory}
      />

      {/* 1. HERO FEATURED POST (Spotlight) */}
      {(!searchQuery ||
        FEATURED_POST.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        FEATURED_POST.excerpt.toLowerCase().includes(searchQuery.toLowerCase())) && (
        <FeaturedPostCard post={FEATURED_POST} />
      )}

      {/* 2. MAIN ARTICLES GRID & SIDEBAR */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Articles Grid (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          {filteredArticles.length === 0 ? (
            <div className="rounded-3xl border border-dashed bg-card/60 p-12 text-center text-muted-foreground">
              لا توجد مقالات مطابقة لبحثك في هذا القسم.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.map((art) => (
                <ArticleCard key={art.slug} article={art} />
              ))}
            </div>
          )}
        </div>

        {/* Sidebar (4 cols) */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Search Widget */}
          <BlogSearchWidget currentQuery={searchQuery} />

          {/* Categories Widget */}
          <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
            <h3 className="text-sm font-bold text-heading mb-4 flex items-center gap-2">
              <LuFolderOpen className="text-primary" />
              أقسام وتصنيفات المدونة
            </h3>
            <div className="space-y-1.5">
              {CATEGORIES.slice(1).map((cat, idx) => (
                <Link
                  key={idx}
                  href={`/blog?category=${cat.slug}`}
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-muted transition-colors text-xs text-muted-foreground hover:text-heading group"
                >
                  <span className="flex items-center gap-2">
                    <LuChevronLeft className="text-[9px] text-muted-foreground group-hover:text-primary transition-colors rtl:rotate-180" />
                    <span>{cat.name}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-muted group-hover:bg-primary-soft text-muted-foreground group-hover:text-primary text-[10px] font-bold">
                    {cat.count}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Free Trial SaaS CTA Widget */}
          <div className="bg-card rounded-2xl p-6 border border-primary/30 bg-gradient-brand-soft text-center relative overflow-hidden shadow-card">
            <div className="w-12 h-12 rounded-2xl bg-gradient-brand text-primary-foreground flex items-center justify-center text-xl mx-auto mb-3 shadow-glow-primary">
              <LuRocket />
            </div>
            <h3 className="text-base font-black text-heading mb-2">جرب سيلزواي مجاناً</h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              ضاعف مبيعات شركتك مع صائد العملاء B2B ومساعد الواتساب الذكي Soli AI.
            </p>
            <Button asChild variant="brand" size="lg" className="w-full">
              <Link href="/register">ابدأ تجربتك المجانية (3 أيام)</Link>
            </Button>
          </div>

          {/* Recent Posts Widget */}
          <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
            <h3 className="text-sm font-bold text-heading mb-4 flex items-center gap-2">
              <LuClock3 className="text-primary" />
              أحدث المقالات
            </h3>
            <div className="space-y-3">
              {ARTICLES.slice(0, 4).map((art, idx) => (
                <Link
                  key={idx}
                  href={`/blog/${art.slug}`}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-muted border border-border relative">
                    <Image
                      src={art.image}
                      alt={art.title}
                      width={56}
                      height={56}
                      unoptimized
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <div className="grow">
                    <h4 className="text-xs font-bold text-heading group-hover:text-primary line-clamp-2 leading-relaxed transition-colors">
                      {art.title}
                    </h4>
                    <div className="text-[10px] text-muted-foreground mt-1">{art.date}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Popular Tags Widget */}
          <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
            <h3 className="text-sm font-bold text-heading mb-3 flex items-center gap-2">
              <LuTags className="text-primary" />
              الوسوم الأكثر بحثاً
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR_TAGS.map((tag, idx) => (
                <Link
                  key={idx}
                  href={`/blog?q=${encodeURIComponent(tag.replace("#", ""))}`}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-muted hover:bg-primary-soft text-muted-foreground hover:text-primary border border-border transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

export default function BlogPage({ searchParams }: BlogPageProps) {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground pt-24 pb-20 relative overflow-hidden">
      {/* Background glow decoration */}
      <div className="absolute inset-x-0 top-16 -z-10 h-125 bg-sky pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-10 text-center md:text-right flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-primary-soft text-primary border border-primary/20 mb-3">
              <LuBookOpen className="text-teal" />
              بنك المعرفة واستراتيجيات المبيعات
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-heading tracking-tight">
              مدونة <span className="text-gradient-brand">سيلزواي للمبيعات الحديثة</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base mt-2.5 max-w-2xl leading-relaxed">
              أحدث المقالات، دراسات الحالة، وتكتيكات أتمتة المبيعات والذكاء الاصطناعي
              لمساعدتك في بناء منظومة بيع لا تتوقف.
            </p>
          </div>

          {/* Quick Stats Badge */}
          <div className="flex items-center justify-center md:justify-end gap-3 text-xs">
            <div className="bg-card border border-border px-4 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-card">
              <LuNewspaper className="text-primary text-base" />
              <div>
                <div className="font-black text-heading text-sm">6</div>
                <div className="text-[10px] text-muted-foreground">مقال متخصص</div>
              </div>
            </div>
            <div className="bg-card border border-border px-4 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-card">
              <LuUsers className="text-teal text-base" />
              <div>
                <div className="font-black text-heading text-sm">+25,000</div>
                <div className="text-[10px] text-muted-foreground">قارئ شهرياً</div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic content wrapped in Suspense for Next.js 16 Partial Prerendering */}
        <Suspense
          fallback={
            <div className="h-96 rounded-3xl bg-card/60 animate-pulse border border-border" />
          }
        >
          <BlogListContent searchParams={searchParams} />
        </Suspense>
      </div>

      {/* Conversion Banner Section */}
      <section className="relative z-10 border-t border-border bg-gradient-brand-soft py-16 px-4 sm:px-6 lg:px-8 mt-24">
        <div className="max-w-5xl mx-auto bg-card rounded-3xl p-8 md:p-12 text-center relative overflow-hidden border border-primary/20 shadow-float">
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary-soft rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -top-20 w-64 h-64 bg-teal-soft rounded-full blur-3xl pointer-events-none" />

          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-primary-soft text-primary border border-primary/20 mb-4">
            <LuSparkles className="text-teal" />
            نظام تشغيل المبيعات المتكامل
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-heading mb-4">
            هل أنت مستعد لمضاعفة مبيعات شركتك وأتمتة محادثات الواتساب؟
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base leading-relaxed mb-8">
            انضم لمئات الشركات الرائدة التي تستخدم سيلزواي (Saleszawy) لصيد العملاء
            المستهدفين، إسنادهم لمساعد Soli AI الذكي، وإغلاق الصفقات بأعلى معدل تحويل.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              variant="brand"
              size="xl"
              className="h-auto min-h-14 w-full whitespace-normal px-3 py-3 text-sm leading-5 sm:h-14 sm:w-auto sm:whitespace-nowrap sm:px-8 sm:py-0 sm:text-base"
            >
              <Link href="/register">
                <LuRocket /> ابدأ تجربتك المجانية الآن (3 أيام مجاناً)
              </Link>
            </Button>
            <Button asChild variant="soft" size="xl" className="w-full sm:w-auto">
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
