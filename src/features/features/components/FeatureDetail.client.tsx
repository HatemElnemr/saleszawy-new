"use client";

import Link from "next/link";
import {
  LuArrowLeft,
  LuArrowUpLeft,
  LuCheck,
  LuCircleCheck,
  LuSparkles,
} from "react-icons/lu";
import { ApiClientError } from "@/lib/api";
import { usePublishedFeature } from "@/features/features/hooks/usePublishedFeature";
import {
  FEATURE_ICONS,
  FEATURE_ICON_FALLBACK,
} from "@/features/features/data/feature-icons";

export function FeatureDetail({ slug }: { slug: string }) {
  const {
    data: feature,
    error,
    isLoading,
    isError,
    refetch,
  } = usePublishedFeature(slug);

  if (isLoading) {
    return (
      <main dir="rtl" className="min-h-screen bg-background px-4 pb-20 pt-28 sm:px-6">
        <div className="mx-auto max-w-6xl animate-pulse">
          <div className="h-5 w-32 rounded bg-muted" />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
            <div className="rounded-3xl border bg-card p-8 sm:p-12">
              <div className="size-16 rounded-2xl bg-muted" />
              <div className="mt-8 h-10 max-w-xl rounded bg-muted" />
              <div className="mt-4 h-5 max-w-2xl rounded bg-muted" />
              <div className="mt-3 h-5 max-w-xl rounded bg-muted" />
            </div>
            <div className="h-64 rounded-3xl border bg-card" />
          </div>
          <div className="mt-8 h-64 rounded-3xl border bg-card" />
        </div>
      </main>
    );
  }

  if (isError && error instanceof ApiClientError && error.status === 404) {
    return (
      <main dir="rtl" className="flex min-h-[70vh] items-center justify-center px-4 py-24">
        <section className="w-full max-w-lg rounded-3xl border border-border bg-card p-8 text-center shadow-card sm:p-10">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
            <LuSparkles className="size-7" aria-hidden="true" />
          </span>
          <h1 className="mt-5 text-2xl font-extrabold text-heading">الميزة غير موجودة</h1>
          <p className="mt-3 leading-7 text-muted-foreground">
            قد يكون الرابط غير صحيح أو تم تحديث هذه الميزة.
          </p>
          <Link
            href="/features"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground transition hover:opacity-90"
          >
            استعراض كل المميزات
            <LuArrowLeft className="size-4" aria-hidden="true" />
          </Link>
        </section>
      </main>
    );
  }

  if (isError || !feature) {
    return (
      <main dir="rtl" className="flex min-h-[70vh] items-center justify-center px-4 py-24">
        <section className="w-full max-w-lg rounded-3xl border border-border bg-card p-8 text-center shadow-card sm:p-10">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
            <LuSparkles className="size-7" aria-hidden="true" />
          </span>
          <h1 className="mt-5 text-2xl font-extrabold text-heading">تعذر تحميل تفاصيل الميزة</h1>
          <p className="mt-3 leading-7 text-muted-foreground">
            تحقق من اتصالك بالإنترنت ثم حاول مرة أخرى.
          </p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            إعادة المحاولة
            <LuArrowLeft className="size-4" aria-hidden="true" />
          </button>
        </section>
      </main>
    );
  }

  const Icon = FEATURE_ICONS[feature.icon] ?? FEATURE_ICON_FALLBACK;
  const featureCtaUrl = feature.cta.url || "https://saleszawy.com/register-company";

  return (
    <main dir="rtl" className="relative isolate min-h-screen overflow-hidden bg-background px-4 pb-20 pt-28 sm:px-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-gradient-sky opacity-80" />

      <div className="mx-auto max-w-6xl">
        <Link
          href="/features"
          className="group inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/80 px-4 py-2 text-sm font-bold text-muted-foreground shadow-sm transition hover:border-primary/30 hover:text-primary"
        >
          <LuArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
          كل المميزات
        </Link>

        <section className="relative mt-6 overflow-hidden rounded-[2rem] border border-border/80 bg-card shadow-float">
          <div className="absolute inset-0 bg-gradient-brand-soft opacity-70" aria-hidden="true" />
          <div className="absolute -left-16 -top-20 size-72 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
          <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:p-14">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-primary/10 bg-card/80 px-3 py-1.5 text-xs font-extrabold text-primary">
                  {feature.category.name}
                </span>
                {feature.badge && (
                  <span className="rounded-full border border-teal/10 bg-teal-soft px-3 py-1.5 text-xs font-extrabold text-teal">
                    {feature.badge}
                  </span>
                )}
              </div>
              <h1 className="mt-6 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-4xl lg:text-5xl">
                {feature.title}
              </h1>
              {feature.summary && (
                <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                  {feature.summary}
                </p>
              )}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={featureCtaUrl}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-extrabold text-primary-foreground shadow-glow-primary transition hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {feature.cta.label || "ابدأ الآن"}
                  <LuArrowLeft className="size-4" aria-hidden="true" />
                </a>
                <span className="text-sm font-semibold text-muted-foreground">
                  ابدأ بخطوة بسيطة مع Saleszawy
                </span>
              </div>
            </div>

            <div className="relative mx-auto flex aspect-square w-full max-w-[230px] items-center justify-center rounded-[2rem] border border-white/70 bg-card/75 shadow-card backdrop-blur-sm">
              <div className="absolute inset-5 rounded-[1.5rem] border border-dashed border-primary/20" aria-hidden="true" />
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-brand-soft opacity-60" aria-hidden="true" />
              <div className="relative flex size-28 items-center justify-center rounded-[1.75rem] bg-gradient-brand text-white shadow-glow-primary">
                <Icon className="size-12" aria-hidden="true" />
              </div>
              <span className="absolute right-5 top-5 flex size-10 items-center justify-center rounded-xl bg-card text-teal shadow-card">
                <LuCircleCheck className="size-5" aria-hidden="true" />
              </span>
              <span className="absolute bottom-5 left-5 flex size-10 items-center justify-center rounded-xl bg-card text-primary shadow-card">
                <LuSparkles className="size-5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </section>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-6">
            <section className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <LuSparkles className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-primary">عن الميزة</p>
                  <h2 className="mt-1 text-xl font-extrabold text-heading sm:text-2xl">نظرة أقرب</h2>
                </div>
              </div>
              <p className="mt-6 whitespace-pre-line text-base leading-8 text-muted-foreground">
                {feature.description}
              </p>
            </section>

            {feature.points.length > 0 && (
              <section className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-teal-soft text-teal">
                    <LuCheck className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-teal">الفوائد</p>
                    <h2 className="mt-1 text-xl font-extrabold text-heading sm:text-2xl">ماذا ستحصل عليه؟</h2>
                  </div>
                </div>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {feature.points.map((point, index) => (
                    <li key={`${index}-${point}`} className="flex gap-3 rounded-2xl border border-border/70 bg-background/70 p-4 leading-7 text-foreground">
                      <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-teal-soft text-teal">
                        <LuCheck className="size-3" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {feature.how_it_works.length > 0 && (
              <section className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <LuArrowUpLeft className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-primary">خطوات واضحة</p>
                    <h2 className="mt-1 text-xl font-extrabold text-heading sm:text-2xl">كيف تعمل؟</h2>
                  </div>
                </div>
                <ol className="mt-6 space-y-3">
                  {feature.how_it_works.map((step, index) => (
                    <li key={`${index}-${step.title}`} className="flex gap-4 rounded-2xl border border-border/70 bg-background/70 p-4">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-sm font-extrabold text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="pt-1 leading-7 text-muted-foreground">{step.title}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>

          <aside className="rounded-3xl border border-border bg-card p-6 shadow-card lg:sticky lg:top-28">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-glow-primary">
              <Icon className="size-6" aria-hidden="true" />
            </div>
            <p className="mt-5 text-sm font-bold text-primary">ابدأ مع Saleszawy</p>
            <h2 className="mt-2 text-2xl font-extrabold leading-snug text-heading">خلّ فريقك ينجز أكثر</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              جرّب هذه الميزة واكتشف كيف تساعد فريقك على إدارة العمل بشكل أسهل.
            </p>
            <a
              href={featureCtaUrl}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-center font-extrabold text-primary-foreground transition hover:-translate-y-0.5 hover:opacity-95"
            >
              {feature.cta.label || "ابدأ الآن"}
              <LuArrowLeft className="size-4" aria-hidden="true" />
            </a>
            <Link href="/features" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-bold text-foreground transition hover:bg-muted">
              استعراض كل المميزات
              <LuArrowLeft className="size-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
