import { SectionHeading } from "@/components/shared/SectionHeading";
import { PricingGrid } from "@/features/pricing/components/PricingGrid.client";
import { LANDING_PLANS } from "@/features/pricing/data/plans";

export function Pricing() {
  return (
    <section id="pricing" className="relative px-4 py-28 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-20 -z-10 h-[500px] bg-sky" />
      <SectionHeading
        eyebrow="خطط واضحة وعادلة"
        title="اختر الباقة المناسبة"
        highlight="لحجم أعمالك"
        subtitle="ابدأ بالتجربة المجانية لمدة 3 أيام، بدون الحاجة لبطاقة ائتمان، وقم بالترقية في أي وقت."
      />
      <PricingGrid plans={LANDING_PLANS} isLanding layoutId="bill-pill" />
    </section>
  );
}
