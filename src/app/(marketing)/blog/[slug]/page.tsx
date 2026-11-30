import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Suspense, cache } from "react";
import ReactMarkdown from "react-markdown";
import { notFound } from "next/navigation";
import {
  LuCalendar,
  LuClock,
  LuChevronLeft,
  LuUser,
} from "react-icons/lu";
import { ApiClientError, getPostBySlug } from "@/lib/api";
import { CopyLinkButton } from "@/features/blog/components/CopyLinkButton.client";
import { CommentsSection } from "@/features/blog/components/CommentsSection";
import { getCurrentUser } from "@/features/auth/session";
import { toBlogPost, resolvePostCover } from "@/features/blog/utils/post-mappers";

export interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

const loadPost = cache(async (slug: string) => {
  try {
    return await getPostBySlug(slug);
  } catch (error) {
    if (error instanceof ApiClientError && error.status === 404) {
      return null;
    }

    throw error;
  }
});

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await loadPost(slug);

  if (!post) {
    return {
      title: "المقال غير موجود | مدونة سيلزواي",
    };
  }

  const description = post.seo?.description || post.excerpt;
  const image = resolvePostCover(post.cover);
  const title = post.seo?.title || `${post.title} | مدونة سيلزواي`;
  const canonical = `/blog/${encodeURIComponent(slug)}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: canonical,
      ...(post.cover ? { images: [image] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(post.cover ? { images: [image] } : {}),
    },
  };
}

function ArticlePageSkeleton() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background pt-24 pb-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 h-4 w-64 animate-pulse rounded bg-muted" />
        <div className="mb-8 space-y-4">
          <div className="h-6 w-32 animate-pulse rounded-full bg-muted" />
          <div className="h-12 w-3/4 animate-pulse rounded-xl bg-muted" />
          <div className="h-4 w-full max-w-2xl animate-pulse rounded bg-muted/70" />
        </div>
        <div className="mb-10 aspect-[16/9] animate-pulse rounded-3xl bg-muted" />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="h-5 w-full animate-pulse rounded bg-muted/70"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ArticlePage({ params }: ArticlePageProps) {
  return (
    <Suspense fallback={<ArticlePageSkeleton />}>
      <ArticlePageContent params={params} />
    </Suspense>
  );
}

async function ArticlePageContent({ params }: ArticlePageProps) {
  const { slug } = await params;
  const postData = await loadPost(slug);

  if (!postData) {
    notFound();
  }

  const post = toBlogPost(postData);
  const user = await getCurrentUser();
  const tags = postData.tags ?? [];
  const categoryParams = new URLSearchParams({
    "filter[category]": postData.category.slug,
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-background pt-24 pb-20 text-foreground">
      <div className="pointer-events-none absolute inset-x-0 top-16 -z-10 h-[500px] bg-sky" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="breadcrumb"
          className="mb-6 flex items-center gap-2 overflow-x-auto whitespace-nowrap pb-1 text-xs text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-heading">
            الرئيسية
          </Link>
          <LuChevronLeft className="text-[10px] rtl:rotate-180" />
          <Link href="/blog" className="transition-colors hover:text-heading">
            المدونة
          </Link>
          <LuChevronLeft className="text-[10px] rtl:rotate-180" />
          <Link
            href={`/blog?${categoryParams.toString()}`}
            className="transition-colors hover:text-heading"
          >
            {post.category}
          </Link>
          <LuChevronLeft className="text-[10px] rtl:rotate-180" />
          <span className="max-w-xs truncate font-bold text-primary">
            {post.title}
          </span>
        </nav>

        <header className="mb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <Link
              href={`/blog?${categoryParams.toString()}`}
              className="rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1 font-bold text-primary transition-colors hover:opacity-80"
            >
              {post.category}
            </Link>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <LuClock className="text-xs text-primary" />
              {post.readTime}
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <LuCalendar className="text-xs" />
              {post.date}
            </span>
          </div>

          <h1 className="text-2xl leading-tight font-black text-heading sm:text-3xl md:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <p className="pt-2 text-base leading-relaxed font-medium text-muted-foreground sm:text-lg">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-full bg-gradient-brand text-base font-bold text-primary-foreground shadow-glow-primary">
                <LuUser />
              </div>
              <div>
                <div className="text-sm font-bold text-heading">
                  {postData.author.name}
                </div>
                {postData.author.title && (
                  <div className="text-xs text-muted-foreground">
                    {postData.author.title}
                  </div>
                )}
              </div>
            </div>
            <CopyLinkButton />
          </div>
        </header>

        <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-3xl border border-border bg-muted shadow-float">
          <Image
            src={post.image}
            alt={post.title}
            width={1200}
            height={675}
            sizes="(min-width: 1024px) 960px, 100vw"
            preload
            className="size-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <article className="lg:col-span-8">
            {postData.content ? (
              <div className="article-content space-y-5 text-base leading-8 text-muted-foreground">
                <ReactMarkdown
                  components={{
                    h1: ({ children }) => (
                      <h1 className="pt-4 text-3xl font-black text-heading">
                        {children}
                      </h1>
                    ),
                    h2: ({ children }) => (
                      <h2 className="border-b border-border pt-4 pb-2 text-2xl font-black text-heading">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="pt-3 text-xl font-black text-heading">
                        {children}
                      </h3>
                    ),
                    p: ({ children }) => (
                      <p className="leading-8">{children}</p>
                    ),
                    ul: ({ children }) => (
                      <ul className="list-disc space-y-2 pe-6">{children}</ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="list-decimal space-y-2 pe-6">{children}</ol>
                    ),
                    li: ({ children }) => <li className="ps-1">{children}</li>,
                    a: ({ children, href }) => (
                      <a
                        href={href}
                        target={href?.startsWith("http") ? "_blank" : undefined}
                        rel={href?.startsWith("http") ? "noreferrer" : undefined}
                        className="font-bold text-primary underline"
                      >
                        {children}
                      </a>
                    ),
                    strong: ({ children }) => (
                      <strong className="font-black text-heading">
                        {children}
                      </strong>
                    ),
                    code: ({ children }) => (
                      <code className="rounded bg-muted px-1.5 py-0.5 font-en text-sm text-heading">
                        {children}
                      </code>
                    ),
                  }}
                >
                  {postData.content}
                </ReactMarkdown>
              </div>
            ) : (
              <p className="rounded-2xl border border-dashed bg-card/60 p-8 text-center text-muted-foreground">
                محتوى هذا المقال غير متاح حالياً.
              </p>
            )}

            <CommentsSection
              postId={postData.id}
              postSlug={slug}
              canComment={Boolean(user)}
            />
          </article>

          <aside className="space-y-6 lg:col-span-4">
            {tags.length > 0 && (
              <div className="sticky top-28 rounded-2xl border border-border bg-card p-5 shadow-card">
                <h2 className="mb-3 text-sm font-bold text-heading">
                  وسوم المقال
                </h2>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/blog?q=${encodeURIComponent(tag)}`}
                      className="rounded-lg border border-border bg-muted px-2.5 py-1 text-xs font-bold text-muted-foreground transition-colors hover:bg-primary-soft hover:text-primary"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
