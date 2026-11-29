"use client";

import Image from "next/image";
import Link from "next/link";
import { LuArrowLeft, LuClock } from "react-icons/lu";
import { Reveal } from "@/components/motion/Reveal.client";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { usePosts } from "@/features/blog/hooks/usePosts";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { splitTitleHighlight } from "@/features/landing/utils/heading";
import type { BlogBlockData } from "@/types/page-block";
import { toBlogPost } from "@/features/blog/utils/post-mappers";

export function BlogPreviewSection() {
  const { data: blogBlock, isLoading: blockLoading } =
    usePageBlock<BlogBlockData>("home", "blog");
  const {
    data: postsResponse,
    isLoading: postsLoading,
    isError: postsError,
    refetch,
  } = usePosts();

  const configuredLimit = blogBlock?.limit;
  const limit =
    typeof configuredLimit === "number" && configuredLimit > 0
      ? Math.min(Math.max(1, Math.floor(configuredLimit)), 3)
      : 3;
  const posts = (postsResponse?.posts ?? []).map(toBlogPost);
  const visiblePosts = posts.slice(0, limit);
  const { title, highlight } = splitTitleHighlight(blogBlock?.title, 2);
  const gridLayout =
    visiblePosts.length === 1
      ? "max-w-sm grid-cols-1"
      : visiblePosts.length === 2
        ? "max-w-5xl sm:grid-cols-2"
        : "max-w-5xl sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="blog" className="px-4 py-16 sm:px-6 lg:px-8">
      {blockLoading && !blogBlock ? (
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
          <div className="h-7 w-40 animate-pulse rounded-full bg-muted" />
          <div className="h-12 w-80 animate-pulse rounded-2xl bg-muted" />
        </div>
      ) : blogBlock ? (
        <SectionHeading
          eyebrow={blogBlock.eyebrow}
          tone="teal"
          title={title}
          highlight={highlight}
        />
      ) : null}

      <Reveal className="mx-auto mt-8">
        {postsLoading && !postsResponse ? (
          <div className="mx-auto h-72 max-w-5xl animate-pulse rounded-3xl border bg-card/70" />
        ) : postsError && !postsResponse ? (
          <div className="mx-auto max-w-5xl rounded-2xl border border-dashed bg-card/60 p-8 text-center text-sm text-muted-foreground">
            تعذر تحميل المقالات حالياً.{" "}
            <button
              type="button"
              onClick={() => void refetch()}
              className="font-bold text-primary hover:underline"
            >
              أعد المحاولة
            </button>
          </div>
        ) : visiblePosts.length ? (
          <div className={`mx-auto grid gap-4 ${gridLayout}`}>
            {visiblePosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block min-w-0"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-card transition-shadow hover:shadow-float">
                  <div className="relative aspect-video overflow-hidden bg-muted">
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={800}
                      height={450}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      {post.category && (
                        <span className="rounded-full bg-teal-tint px-2.5 py-1 text-teal">
                          {post.category}
                        </span>
                      )}
                      {post.readTime && (
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <LuClock className="size-3" /> {post.readTime}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 line-clamp-2 text-base leading-snug font-black">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-6 text-muted-foreground">
                      {post.excerpt}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-4 text-xs font-extrabold text-primary">
                      اقرأ المقال{" "}
                      <LuArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-5xl rounded-2xl border border-dashed bg-card/60 p-8 text-center text-sm text-muted-foreground">
            لا توجد مقالات منشورة حالياً.{" "}
            <Link href="/blog" className="font-bold text-primary hover:underline">
              تصفح المدونة
            </Link>
          </div>
        )}
      </Reveal>
    </section>
  );
}
