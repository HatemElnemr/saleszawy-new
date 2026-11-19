"use client";

import Link from "next/link";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { PricingGrid } from "@/features/pricing/components/PricingGrid.client";
import type { PricingPlan } from "@/features/pricing/types";

interface DocsPricingPlansProps {
  plans: PricingPlan[];
}

export default function DocsPricingPlans({ plans }: DocsPricingPlansProps) {
  return (
    <>
      <PricingGrid plans={plans} layoutId="docs-billing-pill" />

      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/analytics"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading transition-colors group-hover:text-primary">
              التقارير والتحليلات
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/integrations"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading transition-colors group-hover:text-primary">
              التكاملات
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>
    </>
  );
}
