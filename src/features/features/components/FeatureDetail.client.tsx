"use client";

import Link from "next/link";
import { useFeatures } from "@/features/features/hooks/useFeatures";
import {
  FEATURE_ICONS,
  FEATURE_ICON_FALLBACK,
} from "@/features/features/data/feature-icons";

export function FeatureDetail({ slug }: { slug: string }) {
  const { data, isLoading, isError, refetch } = useFeatures("features");

  if (isLoading) {
    return (
      <main className="mx-auto min-h-[70vh] max-w-5xl px-4 py-24 sm:px-6">
        <div className="h-10 w-2/3 animate-pulse rounded-xl bg-muted" />
        <div className="mt-6 h-28 animate-pulse rounded-2xl bg-muted/70" />
        <div className="mt-10 h-48 animate-pulse rounded-2xl bg-muted/50" />
      </main>
    );
  }

  if (isError || !data) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-heading">تعذّر تحميل تفاصيل الميزة</h1>
        <p className="mt-3 text-muted-foreground">تحقق من اتصالك وحاول مرة أخرى.</p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="mt-6 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground"
        >
          إعادة المحاولة
        </button>
      </main>
    );
  }

  const feature = data.features.find((item) => item.slug === slug);

  if (!feature) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold text-heading">الميزة غير موجودة</h1>
        <p className="mt-3 text-muted-foreground">قد يكون الرابط غير صحيح أو تم تحديث الميزة.</p>
        <Link href="/features" className="mt-6 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground">
          استعراض كل المميزات
        </Link>
      </main>
    );
  }

  const Icon = FEATURE_ICONS[feature.icon] ?? FEATURE_ICON_FALLBACK;
  const featureCtaUrl = feature.cta.url || "https://saleszawy.com/register-company";

  return (
    <main dir="rtl" className="min-h-screen bg-background px-4 pb-20 pt-28 sm:px-6">
      <article className="mx-auto max-w-5xl">
        <Link href="/features" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
          <span aria-hidden="true">→</span> كل المميزات
        </Link>

        <header className="mt-8 rounded-3xl border border-border bg-gradient-brand-soft p-7 sm:p-12">
          <div className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
            <Icon className="size-7" aria-hidden="true" />
          </div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary">
              {feature.category.name}
            </span>
            {feature.badge && (
              <span className="rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal">
                {feature.badge}
              </span>
            )}
          </div>
          <h1 className="text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
            {feature.title}
          </h1>
          {feature.summary && (
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
              {feature.summary}
            </p>
          )}
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-8">
            <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-heading">عن الميزة</h2>
              <p className="mt-4 whitespace-pre-line text-base leading-8 text-muted-foreground">
                {feature.description}
              </p>
            </section>

            {feature.points.length > 0 && (
              <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-heading">ماذا ستحصل عليه؟</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {feature.points.map((point, index) => (
                    <li key={`${index}-${point}`} className="flex gap-3 rounded-xl bg-muted/50 p-4 leading-7 text-foreground">
                      <span className="mt-1 text-primary" aria-hidden="true">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {feature.how_it_works.length > 0 && (
              <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-heading">كيف تعمل؟</h2>
                <ol className="mt-5 space-y-4">
                  {feature.how_it_works.map((step, index) => (
                    <li key={`${index}-${step.title}`} className="flex gap-4">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-soft font-bold text-primary">
                        {index + 1}
                      </span>
                      <p className="pt-1 leading-7 text-muted-foreground">{step.title}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>

          <aside className="h-fit rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-28">
            <h2 className="text-xl font-bold text-heading">ابدأ مع Saleszawy</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              جرّب هذه الميزة واكتشف كيف تساعد فريقك على إدارة العمل بشكل أسهل.
            </p>
            <a
              href={featureCtaUrl}
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-primary px-5 py-3 text-center font-bold text-primary-foreground transition hover:opacity-90"
            >
              {feature.cta.label || "ابدأ الآن"}
            </a>
            <Link href="/features" className="mt-4 block text-center text-sm font-bold text-primary hover:underline">
              العودة إلى المميزات
            </Link>
          </aside>
        </div>
      </article>
    </main>
  );
}
