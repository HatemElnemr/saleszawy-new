"use client";

import { LuArrowUp, LuCpu, LuLock, LuShieldCheck } from "react-icons/lu";
import { Logo } from "@/components/shared/Logo";
import { useLayoutConfig } from "@/features/landing/hooks/useLayoutConfig";
import { DEFAULT_ACCOUNT_LINKS, DEFAULT_PLATFORM_LINKS } from "@/features/landing/data/mock";

export function LandingFooter() {
  const {
    data: layout,
    isLoading: layoutLoading,
    isPlaceholderData: layoutIsPlaceholder,
    isFetching: layoutFetching,
  } = useLayoutConfig();
  const isLayoutPending =
    layoutLoading || (layoutIsPlaceholder && layoutFetching);
  const footer = layout?.footer;

  const description =
    footer?.description ||
    "نظام تشغيل المبيعات الأذكى للشركات لإدارة مسارات العملاء، أتمتة الواتساب، والتحليلات اللحظية.";
  const badge = footer?.brand.badge || "v2.0 AI";
  const copyright =
    footer?.copyright || "© 2026 سيلزواي Saleszawy. جميع الحقوق محفوظة.";
  const backToTopLabel = footer?.back_to_top_label || "العودة للأعلى";
  const hasApiColumns = Boolean(footer?.columns && footer.columns.length > 0);

  return (
    <footer className="relative border-t border-border/80 bg-card/65 px-4 pt-14 pb-8 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div className="md:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            {description}
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal-soft/70 px-3 py-1 text-xs font-bold text-teal">
            <span className="size-2 rounded-full bg-teal" />
            منصة متكاملة · {badge}
          </div>
        </div>

        {isLayoutPending ? (
          [0, 1, 2].map((col) => (
            <div key={col} className="space-y-3" aria-hidden="true">
              <div className="h-5 w-24 animate-pulse rounded-lg bg-muted/80" />
              <div className="space-y-2.5 pt-1">
                <div className="h-4 w-28 animate-pulse rounded-full bg-muted/70" />
                <div className="h-4 w-32 animate-pulse rounded-full bg-muted/70" />
                <div className="h-4 w-24 animate-pulse rounded-full bg-muted/70" />
              </div>
            </div>
          ))
        ) : hasApiColumns ? (
          footer!.columns.map((col, colIndex) => (
            <div key={col.key}>
              <h4 className="flex items-center gap-2 text-sm font-black text-heading">
                <span
                  className={
                    colIndex % 2 === 0
                      ? "h-3.5 w-1 rounded-full bg-primary"
                      : "h-3.5 w-1 rounded-full bg-teal"
                  }
                />
                {col.title}
              </h4>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
                {col.items.map((item) =>
                  item.url ? (
                    <li key={item.id}>
                      <a
                        href={item.url}
                        target={item.new_tab ? "_blank" : undefined}
                        rel={item.new_tab ? "noopener noreferrer" : undefined}
                        className="group inline-flex items-center gap-1.5 transition-colors duration-200 hover:font-semibold hover:text-primary"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-primary/0 transition-all duration-200 group-hover:bg-primary" />
                        <span className="transition-transform duration-200 group-hover:-translate-x-0.5">
                          {item.label}
                        </span>
                      </a>
                    </li>
                  ) : (
                    <li
                      key={item.id}
                      className="flex items-center gap-2.5 text-sm text-muted-foreground"
                    >
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-teal/20 bg-teal-soft text-teal">
                        <LuShieldCheck className="size-3.5" />
                      </span>
                      <span>{item.label}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))
        ) : (
          <>
            <div>
              <h4 className="flex items-center gap-2 text-sm font-black text-heading">
                <span className="h-3.5 w-1 rounded-full bg-primary" />
                روابط المنظومة
              </h4>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
                {DEFAULT_PLATFORM_LINKS.map(([href, label]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="group inline-flex items-center gap-1.5 transition-colors duration-200 hover:font-semibold hover:text-primary"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary/0 transition-all duration-200 group-hover:bg-primary" />
                      <span className="transition-transform duration-200 group-hover:-translate-x-0.5">
                        {label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="flex items-center gap-2 text-sm font-black text-heading">
                <span className="h-3.5 w-1 rounded-full bg-teal" />
                حسابات وبوابات
              </h4>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
                {DEFAULT_ACCOUNT_LINKS.map(([href, label]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="group inline-flex items-center gap-1.5 transition-colors duration-200 hover:font-semibold hover:text-primary"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-teal/0 transition-all duration-200 group-hover:bg-teal" />
                      <span className="transition-transform duration-200 group-hover:-translate-x-0.5">
                        {label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="flex items-center gap-2 text-sm font-black text-heading">
                <span className="h-3.5 w-1 rounded-full bg-primary" />
                الأمان والاعتمادية
              </h4>
              <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-teal/20 bg-teal-soft text-teal">
                    <LuLock className="size-3.5" />
                  </span>
                  <span>تشفير بيانات 256-bit SSL</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-teal/20 bg-teal-soft text-teal">
                    <LuShieldCheck className="size-3.5" />
                  </span>
                  <span>بنية سحابية معزولة Multi-Tenant</span>
                </li>
                <li className="pt-1">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/80 px-2.5 py-1 font-en text-xs font-semibold text-foreground/80">
                    <LuCpu className="size-3.5 text-primary" />
                    Saleszawy Engine v2.0
                  </span>
                </li>
              </ul>
            </div>
          </>
        )}
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-border/80 pt-6 text-xs text-muted-foreground sm:flex-row">
        <p>{copyright}</p>

        <a
          href="#top"
          className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3.5 py-1.5 font-bold text-foreground/85 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
        >
          <span>{backToTopLabel}</span>
          <LuArrowUp className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}