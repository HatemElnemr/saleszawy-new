import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  LuClock,
  LuCalendar,
  LuEye,
  LuUser,
  LuListOrdered,
  LuChevronLeft,
} from "react-icons/lu";
import { CopyLinkButton } from "@/features/blog/components/CopyLinkButton.client";
import { getAllPosts, getPostBySlug } from "@/features/blog/data/articles";

export interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "المقال غير موجود | مدونة سيلزواي",
    };
  }

  return {
    title: `${post.title} | مدونة سيلزواي`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-24 pb-20 relative overflow-hidden">
      <div className="absolute inset-x-0 top-16 -z-10 h-[500px] bg-sky pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb UI */}
        <nav
          aria-label="breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs text-muted-foreground overflow-x-auto whitespace-nowrap pb-1"
        >
          <Link href="/" className="hover:text-heading transition-colors">
            الرئيسية
          </Link>
          <LuChevronLeft className="text-[10px] rtl:rotate-180" />
          <Link href="/blog" className="hover:text-heading transition-colors">
            المدونة
          </Link>
          <LuChevronLeft className="text-[10px] rtl:rotate-180" />
          <Link
            href={`/blog?category=${post.categorySlug || "all"}`}
            className="hover:text-heading transition-colors"
          >
            {post.category}
          </Link>
          <LuChevronLeft className="text-[10px] rtl:rotate-180" />
          <span className="text-primary font-bold truncate max-w-xs">{post.title}</span>
        </nav>

        {/* Article Header */}
        <header className="mb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <Link
              href={`/blog?category=${post.categorySlug || "all"}`}
              className="px-3.5 py-1 rounded-full font-bold bg-primary-soft text-primary border border-primary/20 hover:opacity-80 transition-colors"
            >
              {post.category}
            </Link>
            <span className="text-muted-foreground flex items-center gap-1.5">
              <LuClock className="text-xs text-primary" />
              {post.readTime}
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground flex items-center gap-1.5">
              <LuCalendar className="text-xs" />
              {post.date}
            </span>
            {post.views !== undefined && (
              <>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground flex items-center gap-1.5">
                  <LuEye className="text-xs" />
                  {post.views} مشاهدة
                </span>
              </>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-heading leading-tight">
            {post.title}
          </h1>

          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed pt-2 font-medium">
            {post.excerpt}
          </p>

          {/* Author Pill */}
          <div className="pt-4 border-t border-border flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-brand flex items-center justify-center text-primary-foreground font-bold text-base shadow-glow-primary">
                <LuUser />
              </div>
              <div>
                <div className="text-sm font-bold text-heading">{post.author}</div>
                {post.authorTitle && (
                  <div className="text-xs text-muted-foreground">{post.authorTitle}</div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <CopyLinkButton />
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="mb-10 rounded-3xl overflow-hidden aspect-[16/9] bg-muted border border-border shadow-float relative">
          <Image
            src={post.image}
            alt={post.title}
            width={1200}
            height={675}
            unoptimized
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <div className="space-y-6 text-muted-foreground leading-relaxed text-base article-content">
              {post.sections && post.sections.length > 0 ? (
                post.sections.map((sec) => (
                  <section key={sec.id} id={sec.id} className="space-y-3">
                    <h2 className="text-2xl font-black text-heading pt-4 pb-2 border-b border-border">
                      {sec.title}
                    </h2>
                    <p>{sec.body}</p>
                  </section>
                ))
              ) : (
                <div className="space-y-4">
                  <h2 className="text-2xl font-black text-heading pt-4 pb-2 border-b border-border">
                    لماذا أصبح الواتساب القناة البيعية الأولى للشركات في 2026؟
                  </h2>
                  <p>
                    تشير دراسات السوق الحديثة في منطقة الشرق الأوسط وشمال أفريقيا إلى أن نسبة فتح
                    رسائل الواتساب تتجاوز <strong className="text-heading">98%</strong>،
                    مقارنة بـ 18% فقط للبريد الإلكتروني التقليدي.
                  </p>
                </div>
              )}
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="sticky top-28 space-y-6">
              <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
                <h3 className="text-sm font-bold text-heading mb-3 flex items-center gap-2 pb-2 border-b border-border">
                  <LuListOrdered className="text-primary" />
                  فهرس محتويات المقال
                </h3>
                <nav className="space-y-2 text-xs text-muted-foreground">
                  {post.sections && post.sections.length > 0 ? (
                    post.sections.map((sec) => (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        className="block py-1 hover:text-primary transition-colors"
                      >
                        {sec.title}
                      </a>
                    ))
                  ) : (
                    <a
                      href="#section-1"
                      className="block py-1 hover:text-primary transition-colors"
                    >
                      لماذا أصبح الواتساب القناة البيعية الأولى؟
                    </a>
                  )}
                </nav>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
