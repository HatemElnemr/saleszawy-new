"use client";

import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { LuArrowLeft, LuClock } from "react-icons/lu";
import { Reveal } from "@/components/motion/Reveal.client";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getPosts, queryKeys } from "@/lib/api";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { splitTitleHighlight } from "@/features/landing/utils/heading";
import type { BlogBlockData } from "@/types/page-block";
import type { PostApiDto } from "@/types/post";

export function BlogPreviewSection() {
  const { data: blogBlock, isLoading: blockLoading } =
    usePageBlock<BlogBlockData>("home", "blog");

  const limit = blogBlock?.limit;

  const {
    data: postsResponse,
    isLoading: postsLoading,
    isError: postsFailed,
  } = useQuery({
    queryKey: queryKeys.posts.list({ limit }),
    queryFn: ({ signal }) => getPosts({ limit }, { signal }),
    enabled: !blockLoading,
    staleTime: 1000 * 60 * 10,
    retry: false,
  });

  const posts: PostApiDto[] = Array.isArray(postsResponse)
    ? postsResponse
    : Array.isArray(postsResponse?.data)
      ? postsResponse.data
      : [];

  const visiblePosts =
    typeof limit === "number" && limit > 0 ? posts.slice(0, limit) : posts;
  const featuredPost = visiblePosts[0];
  const secondaryPosts = visiblePosts.slice(1);
  const { title, highlight } = splitTitleHighlight(blogBlock?.title, 2);

  return (
    <section id="blog" className="px-4 py-24 sm:px-6 lg:px-8">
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

      <Reveal className="mx-auto mt-14 max-w-6xl space-y-6">
        {postsLoading ? (
          <div className="h-80 animate-pulse rounded-[2rem] border bg-card/70" />
        ) : postsFailed ? (
          <div className="rounded-[2rem] border border-dashed bg-card/60 p-10 text-center text-sm text-muted-foreground">
            تعذر تحميل المقالات حالياً.
          </div>
        ) : featuredPost ? (
          <>
            <Link href={`/blog/${featuredPost.slug}`} className="block">
              <article className="group grid overflow-hidden rounded-[2rem] border bg-card shadow-card transition-shadow hover:shadow-float md:grid-cols-2">
                <div className="relative overflow-hidden bg-muted">
                  {featuredPost.image_url && (
                    <Image
                      src={featuredPost.image_url}
                      alt={featuredPost.title}
                      width={1280}
                      height={800}
                      unoptimized
                      className="h-full min-h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="flex flex-col justify-center p-8 md:p-12">
                  <div className="flex items-center gap-3 text-xs font-bold">
                    {featuredPost.category && (
                      <span className="rounded-full bg-teal-tint px-3 py-1 text-teal">
                        {featuredPost.category}
                      </span>
                    )}
                    {featuredPost.read_time && (
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <LuClock className="size-3.5" /> {featuredPost.read_time}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 text-2xl font-black leading-snug md:text-3xl">
                    {featuredPost.title}
                  </h3>
                  <p className="mt-4 text-base leading-8 text-muted-foreground">
                    {featuredPost.excerpt}
                  </p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-primary">
                    اقرأ المقال{" "}
                    <LuArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                  </span>
                </div>
              </article>
            </Link>

            {secondaryPosts.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2">
                {secondaryPosts.map((post) => (
                  <Link
                    key={post.id ?? post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col justify-between rounded-3xl border bg-card p-6 shadow-card transition-shadow hover:shadow-float"
                  >
                    <div>
                      <div className="flex items-center gap-3 text-xs font-bold">
                        {post.category && (
                          <span className="rounded-full bg-teal-tint px-3 py-1 text-teal">
                            {post.category}
                          </span>
                        )}
                        {post.read_time && (
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <LuClock className="size-3.5" /> {post.read_time}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-4 text-xl font-black leading-snug">
                        {post.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-7 text-muted-foreground">
                        {post.excerpt}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-primary">
                      اقرأ المقال{" "}
                      <LuArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="rounded-[2rem] border border-dashed bg-card/60 p-10 text-center text-sm text-muted-foreground">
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
