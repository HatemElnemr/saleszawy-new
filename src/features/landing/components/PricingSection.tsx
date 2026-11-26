"use client";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { PricingGrid } from "@/features/pricing/components/PricingGrid.client";
import { usePricingPlans } from "@/features/pricing/hooks/usePricingPlans";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { splitTitleHighlight } from "@/features/landing/utils/heading";
import type { PricingBlockData } from "@/types/page-block";

export function Pricing() {
  const { data: pricingBlock, isLoading: blockLoading } =
    usePageBlock<PricingBlockData>("home", "pricing");

  const { plans, isLoading: plansLoading, isError: plansError, refetch } = usePricingPlans("EGP");

  const { title, highlight } = splitTitleHighlight(pricingBlock?.title, 2);

  return (
    <section id="pricing" className="relative px-4 py-28 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-20 -z-10 h-[500px] bg-sky" />

      {blockLoading && !pricingBlock ? (
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
          <div className="h-7 w-36 animate-pulse rounded-full bg-card" />
          <div className="h-12 w-80 animate-pulse rounded-2xl bg-card" />
          <div className="h-8 w-full max-w-xl animate-pulse rounded-xl bg-card/70" />
        </div>
      ) : pricingBlock ? (
        <SectionHeading
          eyebrow={pricingBlock.eyebrow}
          title={title}
          highlight={highlight}
          subtitle={pricingBlock.subtitle}
        />
      ) : null}

      {plansLoading && plans.length === 0 ? (
        <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="h-[32rem] animate-pulse rounded-[2rem] border bg-card/70"
            />
          ))}
        </div>
      ) : plansError ? (
        <div role="alert" className="mx-auto mt-14 max-w-2xl rounded-3xl border border-destructive/20 bg-card p-10 text-center text-sm text-muted-foreground">
          <p>تعذر تحميل الباقات حالياً. يرجى المحاولة مرة أخرى.</p>
          <button type="button" onClick={() => void refetch()} className="mt-4 font-bold text-primary hover:underline">
            إعادة المحاولة
          </button>
        </div>
      ) : plans.length > 0 ? (
        <PricingGrid
          plans={plans}
          isLanding
          layoutId="bill-pill"
          monthlyLabel={pricingBlock?.monthly_label}
          yearlyLabel={pricingBlock?.yearly_label}
          yearlyBadge={pricingBlock?.yearly_badge}
        />
      ) : (
        <div className="mx-auto mt-14 max-w-2xl rounded-3xl border border-dashed bg-card/60 p-10 text-center text-sm text-muted-foreground">
          لا توجد باقات متاحة للعرض حالياً.
        </div>
      )}
    </section>
  );
}
