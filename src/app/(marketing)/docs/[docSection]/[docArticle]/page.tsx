import type { Metadata } from "next";
import { cache } from "react";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ApiClientError } from "@/lib/api/axios.client";
import { getDocsArticle } from "@/lib/api/docs";
import { DocsMarkdown } from "@/features/docs/components/DocsMarkdown";
import type { DocsArticle } from "@/types/docs";

type ArticleParams = Promise<{
  docSection: string;
  docArticle: string;
}>;

const loadArticle = cache(
  async (section: string, articleSlug: string): Promise<DocsArticle | null> => {
    try {
      return await getDocsArticle(section, articleSlug);
    } catch (error) {
      if (error instanceof ApiClientError && error.status === 404) {
        return null;
      }

      throw error;
    }
  },
);

export async function generateMetadata({
  params,
}: {
  params: ArticleParams;
}): Promise<Metadata> {
  const { docSection, docArticle } = await params;
  const article = await loadArticle(docSection, docArticle);

  if (!article) {
    return {
      title: "صفحة التوثيق غير موجودة",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const canonical = `/docs/${encodeURIComponent(docSection)}/${encodeURIComponent(docArticle)}`;
  const description =
    article.excerpt ||
    `تعرف على ${article.title} ضمن توثيق منصة سيلزواي.`;

  return {
    title: article.title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      title: article.title,
      description,
      url: canonical,
    },
  };
}

function getArticleBody(article: DocsArticle) {
  const lines = article.content.replace(/\r\n/g, "\n").split("\n");

  while (lines.length && !lines[0].trim()) {
    lines.shift();
  }

  if (lines[0]?.trim() === `# ${article.title.trim()}`) {
    lines.shift();
  }

  while (lines.length && !lines[0].trim()) {
    lines.shift();
  }

  if (article.excerpt && lines[0]?.trim() === article.excerpt.trim()) {
    lines.shift();
  }

  return lines.join("\n").trim();
}

async function DocsArticleContent({ params }: { params: ArticleParams }) {
  const { docSection, docArticle } = await params;
  const article = await loadArticle(docSection, docArticle);
  if (!article) {
    notFound();
  }

  const content = getArticleBody(article);
  const updatedDate = new Date(article.updated_at);
  const updatedLabel = Number.isNaN(updatedDate.getTime())
    ? null
    : new Intl.DateTimeFormat("ar", { dateStyle: "medium" }).format(updatedDate);

  return (
    <article className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      <nav
        aria-label="مسار التنقل"
        className="mb-8 flex flex-wrap items-center gap-2 text-[13px] text-muted-foreground"
      >
        <Link className="transition-colors hover:text-heading" href="/docs">
          التوثيق
        </Link>
        <span aria-hidden="true">/</span>
        <span>{article.section.title}</span>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="font-medium text-heading">
          {article.title}
        </span>
      </nav>

      <header className="mb-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
          {article.section.title}
        </div>
        <h1 className="mb-4 text-3xl leading-tight font-black text-heading sm:text-4xl md:text-5xl">
          {article.title}
        </h1>
        {article.excerpt && (
          <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
            {article.excerpt}
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-3 text-xs text-muted-foreground">
          {article.version && (
            <span className="rounded-lg border bg-card px-3 py-1.5">
              الإصدار {article.version}
            </span>
          )}
          {updatedLabel && (
            <span className="rounded-lg border bg-card px-3 py-1.5">
              آخر تحديث: {updatedLabel}
            </span>
          )}
        </div>
      </header>

      <div className="prose-docs rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
        {content.trim() ? (
          <DocsMarkdown content={content} />
        ) : (
          <p className="text-sm text-muted-foreground">
            لم تتم إضافة محتوى لهذه الصفحة بعد.
          </p>
        )}
      </div>
    </article>
  );
}

function ArticleLoading() {
  return (
    <div
      aria-label="جارٍ تحميل صفحة التوثيق"
      className="min-h-96 space-y-6 px-6 py-10 md:px-12 lg:px-16"
    >
      <div className="h-4 w-40 animate-pulse rounded bg-muted" />
      <div className="h-12 w-2/3 animate-pulse rounded-xl bg-muted" />
      <div className="h-5 w-1/2 animate-pulse rounded bg-muted" />
      <div className="h-64 animate-pulse rounded-3xl border bg-card" />
    </div>
  );
}

export default function DocsArticlePage({
  params,
}: {
  params: ArticleParams;
}) {
  return (
    <Suspense fallback={<ArticleLoading />}>
      <DocsArticleContent params={params} />
    </Suspense>
  );
}
