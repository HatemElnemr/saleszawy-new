import Link from "next/link";
import Image from "next/image";
import { LuSparkles, LuClock3, LuUser, LuArrowLeft } from "react-icons/lu";
import type { BlogPost } from "../types";

export interface FeaturedPostCardProps {
  post: BlogPost;
}

export function FeaturedPostCard({ post }: FeaturedPostCardProps) {
  return (
    <article className="mb-14 bg-card rounded-3xl p-6 sm:p-8 lg:p-10 border border-primary/30 hover:border-primary/60 transition-all shadow-xl relative overflow-hidden group">
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary-soft rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Image */}
        <div className="lg:col-span-7 overflow-hidden rounded-2xl relative aspect-video bg-muted border border-border">
          <Image
            src={post.image}
            alt={post.title}
            width={1200}
            height={675}
            sizes="(min-width: 1024px) 58vw, calc(100vw - 3rem)"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent pointer-events-none" />

          <span className="absolute top-4 right-4 px-3 py-1.5 rounded-xl text-xs font-black bg-amber-500 text-white shadow-lg flex items-center gap-1.5">
            <LuSparkles className="text-xs" />
            مقال مميز (Spotlight)
          </span>
        </div>

        {/* Text Content */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs">
              <span className="px-3 py-1 rounded-full font-bold bg-primary-soft text-primary border border-primary/20">
                {post.category}
              </span>
              <span className="text-muted-foreground flex items-center gap-1">
                <LuClock3 className="text-xs" />
                {post.readTime}
              </span>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">{post.date}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-heading group-hover:text-primary transition-colors leading-snug">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>

            <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
              {post.excerpt}
            </p>
          </div>

          <div className="pt-4 border-t border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-brand flex items-center justify-center text-primary-foreground font-bold text-sm shadow">
                <LuUser />
              </div>
              <div>
                <div className="text-xs font-bold text-heading">{post.author}</div>
                {post.authorTitle && (
                  <div className="text-[11px] text-muted-foreground">
                    {post.authorTitle}
                  </div>
                )}
              </div>
            </div>

            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black text-primary-foreground bg-primary hover:opacity-95 transition-all shadow-glow-primary"
            >
              اقرأ المقال كاملاً
              <LuArrowLeft className="text-[11px] rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
