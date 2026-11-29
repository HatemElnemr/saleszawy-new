import Link from "next/link";
import Image from "next/image";
import { LuClock, LuUser, LuArrowLeft } from "react-icons/lu";
import type { BlogPost } from "../types";

export interface ArticleCardProps {
  article: BlogPost;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/40 transition-all shadow-card flex flex-col justify-between group">
      {/* Card Image */}
      <div className="relative aspect-16/10 overflow-hidden bg-muted">
        <Image
          src={article.image}
          alt={article.title}
          width={800}
          height={500}
          sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, calc(100vw - 2rem)"
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-transparent pointer-events-none" />
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-background/80 backdrop-blur-md text-primary border border-border">
          {article.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-5 grow flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center gap-2.5 text-[11px] text-muted-foreground mb-2">
            <span className="flex items-center gap-1">
              <LuClock className="text-[10px]" />
              {article.readTime}
            </span>
            <span>•</span>
            <span>{article.date}</span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-heading group-hover:text-primary transition-colors leading-snug line-clamp-2 mb-2">
            <Link href={`/blog/${article.slug}`}>{article.title}</Link>
          </h3>

          <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>
        </div>

        <div className="pt-3 border-t border-border flex items-center justify-between text-xs">
          <span className="text-muted-foreground font-medium text-[11px] flex items-center gap-1.5">
            <LuUser className="text-muted-foreground text-[10px]" />
            {article.author}
          </span>

          <Link
            href={`/blog/${article.slug}`}
            className="text-primary group-hover:text-primary-light font-bold inline-flex items-center gap-1 text-xs"
          >
            قراءة المقال
            <LuArrowLeft className="text-[10px] rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </article>
  );
}
