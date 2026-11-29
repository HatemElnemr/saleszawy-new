import type { Metadata } from "next";
import Link from "next/link";
import { LuChevronLeft } from "react-icons/lu";
import DocsPricingPlans from "@/features/docs/components/DocsPricingPlans.client";
import { PLANS } from "@/features/pricing/data/plans";

export const metadata: Metadata = {
  title: "خطط الأسعار",
  description: "تعرف على خطط وأسعار سيلزواي ومميزات كل باقة.",
  alternates: {
    canonical: "/docs/pricing",
  },
};

export default function PricingDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">
          التوثيق
        </Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="font-medium text-foreground/80">خطط الأسعار</span>
      </nav>

      <div className="mb-8 flex flex-wrap items-center gap-3 text-[12px]">
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          🕐 4 دقائق قراءة
        </span>
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          📅 آخر تحديث: أبريل 2026
        </span>
      </div>

      <div className="prose-docs space-y-12">
        <div className="mb-10 flex flex-col items-center text-center md:text-right">
          <h1 className="mb-4 text-[36px] font-extrabold leading-tight text-heading md:text-[48px]">
            اختر خطتك
          </h1>
          <p className="max-w-162.5 text-[17px] leading-[1.8] text-muted-foreground">
            يمكنك اختيار خطتك الآن بمميزات تناسب فئتك.
          </p>
        </div>
        <DocsPricingPlans plans={PLANS} />
      </div>
    </div>
  );
}
