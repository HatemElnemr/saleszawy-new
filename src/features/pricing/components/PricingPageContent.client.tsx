"use client";

import Link from "next/link";
import { LuCircleHelp } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { PricingGrid } from "@/features/pricing/components/PricingGrid.client";
import { usePricingPlans } from "@/features/pricing/hooks/usePricingPlans";

export function PricingPageContent() {
  const { plans, isLoading, isError, refetch } = usePricingPlans("EGP");

  return (
    <div className="relative min-h-screen overflow-hidden bg-background pt-24 pb-20">
      <div className="absolute inset-x-0 top-16 -z-10 h-125 bg-sky" />

      <div className="mx-auto px-4 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-soft px-4 py-1.5 text-xs font-extrabold text-primary">
          <span>شفافية كاملة • بدون رسوم مخفية</span>
        </div>
        <h1 className="mb-4 text-4xl font-black tracking-tight text-heading sm:text-5xl">
          اختر الباقة المناسبة{" "}
          <span className="text-gradient-brand">لحجم أعمالك</span>
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          ابدأ بالتجربة المجانية لمدة 3 أيام، بدون الحاجة لبطاقة ائتمان، وقم
          بالترقية في أي وقت لمضاعفة مبيعاتك.
        </p>

        {isLoading && plans.length === 0 ? (
          <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className="h-[32rem] animate-pulse rounded-[2rem] border bg-card/70"
              />
            ))}
          </div>
        ) : isError ? (
          <div
            role="alert"
            className="mx-auto mt-14 max-w-2xl rounded-3xl border border-destructive/20 bg-card p-10 text-center text-sm text-muted-foreground"
          >
            <p>تعذر تحميل الباقات حالياً. يرجى المحاولة مرة أخرى.</p>
            <button
              type="button"
              onClick={() => void refetch()}
              className="mt-4 font-bold text-primary hover:underline"
            >
              إعادة المحاولة
            </button>
          </div>
        ) : plans.length > 0 ? (
          <PricingGrid plans={plans} layoutId="bill-pill-page" />
        ) : (
          <div className="mx-auto mt-14 max-w-2xl rounded-3xl border border-dashed bg-card/60 p-10 text-center text-sm text-muted-foreground">
            لا توجد باقات متاحة للعرض حالياً.
          </div>
        )}
      </div>

      <div className="mx-auto mt-20 max-w-3xl rounded-3xl border border-border bg-card p-8 px-4 text-center shadow-card">
        <div className="mx-auto mb-4 flex size-10 items-center justify-center rounded-full bg-teal-soft text-teal">
          <LuCircleHelp className="size-5" />
        </div>
        <h2 className="mb-2 text-xl font-bold text-heading">
          هل تحتاج إلى باقة مخصصة لشركتك؟
        </h2>
        <p className="mb-6 text-sm text-muted-foreground">
          إذا كان لديك فريق مبيعات ضخم أو متطلبات ربط خاصة مع أنظمة الـ ERP
          والسنترال، تواصل معنا لتصميم خطة مخصصة بالكامل.
        </p>
        <Button asChild variant="soft" size="lg">
          <Link href="/about#contact">تواصل مع فريق المبيعات</Link>
        </Button>
      </div>
    </div>
  );
}
