import type { Metadata } from "next";
import Link from "next/link";
import { LuCircleHelp } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { PricingGrid } from "@/features/pricing/components/PricingGrid.client";
import { PLANS } from "@/features/pricing/data/plans";

export const metadata: Metadata = {
  title: "باقات وأسعار سيلزواي | خطط مرنة تناسب جميع أحجام الشركات",
  description:
    "اختر الباقة المناسبة لحجم أعمالك. ابدأ بالتجربة المجانية لمدة 3 أيام، بدون الحاجة لبطاقة ائتمان، وقم بالترقية في أي وقت.",
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-20 relative overflow-hidden">
      {/* Background glow header */}
      <div className="absolute inset-x-0 top-16 -z-10 h-125 bg-sky" />

      {/* Header section */}
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-soft text-primary text-xs font-extrabold mb-4">
          <span>شفافية كاملة • بدون رسوم مخفية</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-heading mb-4">
          اختر الباقة المناسبة <span className="text-gradient-brand">لحجم أعمالك</span>
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          ابدأ بالتجربة المجانية لمدة 3 أيام، بدون الحاجة لبطاقة ائتمان، وقم بالترقية في أي وقت لمضاعفة مبيعاتك.
        </p>

        {/* Pricing Grid with Toggle */}
        <PricingGrid plans={PLANS} layoutId="bill-pill-page" />
      </div>

      {/* Support FAQ Note */}
      <div className="max-w-3xl mx-auto mt-20 px-4 text-center bg-card rounded-3xl p-8 border border-border shadow-card">
        <div className="w-10 h-10 rounded-full bg-teal-soft text-teal flex items-center justify-center mx-auto mb-4">
          <LuCircleHelp className="size-5" />
        </div>
        <h3 className="text-xl font-bold text-heading mb-2">هل تحتاج إلى باقة مخصصة لشركتك؟</h3>
        <p className="text-sm text-muted-foreground mb-6">
          إذا كان لديك فريق مبيعات ضخم أو متطلبات ربط خاصة مع أنظمة الـ ERP والسنترال، تواصل معنا لتصميم خطة مخصصة بالكامل.
        </p>
        <Button asChild variant="soft" size="lg">
          <Link href="/about#contact">تواصل مع فريق المبيعات</Link>
        </Button>
      </div>
    </div>
  );
}
