"use client";

import { LuCheck, LuMinus, LuX } from "react-icons/lu";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/motion/Reveal.client";
import { Logo } from "@/components/shared/Logo";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { splitTitleHighlight } from "@/features/landing/utils/heading";
import type { ComparisonBlockData } from "@/types/page-block";

function isUnavailableText(text: string): boolean {
  const normalized = text.trim();
  return normalized.includes("غير متاح") || normalized === "لا";
}

export function Comparison() {
  const { data: comparisonBlock, isLoading } =
    usePageBlock<ComparisonBlockData>("home", "comparison");

  if (isLoading && !comparisonBlock) {
    return (
      <section id="comparison" className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
          <div className="h-7 w-36 animate-pulse rounded-full bg-muted" />
          <div className="h-12 w-80 animate-pulse rounded-2xl bg-muted" />
        </div>
        <div className="mx-auto mt-14 h-96 max-w-5xl animate-pulse rounded-[2.5rem] border bg-card" />
      </section>
    );
  }

  if (!comparisonBlock) {
    return null;
  }

  const { title, highlight } = splitTitleHighlight(comparisonBlock.title, 2);
  const rows = comparisonBlock.rows ?? [];

  return (
    <section id="comparison" className="px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow={comparisonBlock.eyebrow}
        title={title}
        highlight={highlight}
      />
      <Reveal className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-[2.5rem] border bg-card shadow-float">
        <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] items-center border-b bg-background/60 text-xs font-extrabold sm:text-sm">
          <div className="p-3 text-muted-foreground sm:p-5">
            {comparisonBlock.feature_label}
          </div>
          <div className="relative flex min-w-0 items-center justify-center gap-1 bg-primary-tint px-2 py-4 sm:gap-2 sm:px-5">
            <Logo compact />
            <span className="text-center text-heading">
              {comparisonBlock.us_label}
            </span>
          </div>
          <div className="px-2 py-4 text-center text-muted-foreground sm:px-5">
            {comparisonBlock.them_label}
          </div>
        </div>
        {rows.map((row, index) => {
          const unavailable = isUnavailableText(row.them);
          return (
            <div
              key={`${row.feature}-${index}`}
              className={`grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] items-center text-sm transition-colors hover:bg-background/60 ${
                index < rows.length - 1 ? "border-b" : ""
              }`}
            >
              <div className="min-w-0 p-3 font-bold text-heading sm:p-5">
                {row.feature}
              </div>

              <div className="flex h-full min-w-0 items-center justify-center gap-2 bg-primary-tint/60 p-2 font-bold text-teal sm:justify-start sm:gap-2.5 sm:p-5">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-teal text-teal-foreground">
                  <LuCheck className="size-3.5" strokeWidth={3} />
                </span>
                <span className="hidden sm:inline">{row.us}</span>
              </div>

              <div className="flex min-w-0 items-center justify-center gap-2 p-2 text-muted-foreground sm:justify-start sm:gap-2.5 sm:p-5">
                <span
                  className={`grid size-6 shrink-0 place-items-center rounded-full ${
                    unavailable
                      ? "bg-destructive-soft text-destructive"
                      : "bg-amber/10 text-amber"
                  }`}
                >
                  {unavailable ? (
                    <LuX className="size-3.5" strokeWidth={3} />
                  ) : (
                    <LuMinus className="size-3.5" strokeWidth={3} />
                  )}
                </span>
                <span className="hidden sm:inline">{row.them}</span>
              </div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
