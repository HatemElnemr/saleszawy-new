"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  LuCreditCard, 
  LuCheck, 
  LuStar, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function PricingDocsPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");

  const plans = [
    {
      name: "الخطة الماسية",
      monthlyPrice: "1,500",
      yearlyPrice: "15,000",
      description: null,
      buttonText: "اشترك",
      isRecommended: false,
      features: [
        "50 عميل فقط",
        "دعم فني مستمر",
        "تقارير يومية وشهرية",
        billingCycle === "yearly" ? "6 شهور فقط" : "اشتراك شهري مرن",
        "استجابة عالية",
      ],
    },
    {
      name: "الخطة المقترحة",
      monthlyPrice: "2,600",
      yearlyPrice: "25,000",
      description:
        "تمنح المستخدم تجربة أكثر مرونة وراحة، حيث من خلال هذه الخاصية يمكن لكل مستخدم ضبط النظام أو التطبيق بما يتناسب مع احتياجاته.",
      buttonText: "اشترك الآن",
      isRecommended: true,
      features: [
        "منتجات غير محدودة",
        "دعم فني مستمر",
        "تقارير يومية وشهرية",
        "تحديثات مجانية",
        "استجابة عالية",
      ],
    },
    {
      name: "الخطة المخصصة",
      monthlyPrice: "3,650",
      yearlyPrice: "35,000",
      description: null,
      buttonText: "إشترك",
      isRecommended: false,
      features: [
        "غير محدود",
        "دعم فني خاص",
        "تقارير متقدمة",
        "وصول للـ API",
        "مدير حساب مخصص",
      ],
    },
  ];

  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">خطط الأسعار</span>
      </nav>

      {/* Meta Info Bar */}
      <div className="mb-8 flex flex-wrap items-center gap-3 text-[12px]">
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          🕐 4 دقائق قراءة
        </span>
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          📅 آخر تحديث: أبريل 2026
        </span>
      </div>

      <div className="prose-docs space-y-12">
        
        {/* Header Section */}
        <div className="mb-10 text-center flex flex-col items-center md:text-right">
          <h1 className="mb-4 text-[36px] leading-tight  font-extrabold text-heading md:text-[48px]">
            اختر خطتك
          </h1>
          <p className="max-w-[650px] text-[17px] leading-[1.8] text-muted-foreground">
            يمكنك اختيار خطتك الآن بمميزات تناسب فئتك.
          </p>
        </div>

        {/* Interactive Billing Cycle Switcher */}
        <div className="mb-12 flex w-full flex-col items-center justify-center gap-6">
          <div className="flex items-center rounded-full border border-border bg-card p-1.5 shadow-inner backdrop-blur-md">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[14px] font-bold transition-all duration-300 md:px-7 md:text-[15px] cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-accent-foreground/50 text-sales-bg shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              شهري
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("yearly")}
              className={`flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[14px] font-bold transition-all duration-300 md:px-7 md:text-[15px] cursor-pointer ${
                billingCycle === "yearly"
                  ? "bg-accent-foreground/50 text-sales-bg shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              سنوي
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold transition-colors ${
                  billingCycle === "yearly"
                    ? "bg-sales-bg/10 text-sales-bg"
                    : "bg-primary/15 text-primary"
                }`}
              >
                وفر 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid Section */}
        <section className="space-y-6 mb-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-3xl border p-8 shadow-card transition-all duration-300 ${
                  plan.isRecommended
                    ? "border-primary/40 bg-gradient-to-b from-primary/10 via-card to-background ring-1 ring-primary/20"
                    : "border-border bg-card hover:border-primary/30"
                }`}
              >
                {plan.isRecommended && (
                  <div className="absolute -top-3.5 right-8 flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary px-4 py-1 text-[12px] font-bold text-white shadow-sm">
                    <LuStar className="h-3.5 w-3.5 fill-white" />
                    الخطة المقترحة
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="mb-2 text-[18px] font-bold text-heading">{plan.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[40px] font-extrabold text-heading transition-all duration-300">
                      {billingCycle === "yearly" ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-[13px] text-muted-foreground">
                      {billingCycle === "yearly" ? "ج.م / سنوياً" : "ج.م / شهرياً"}
                    </span>
                  </div>
                </div>

                {plan.description && (
                  <p className="mb-6 text-[13px] leading-relaxed text-muted-foreground">
                    {plan.description}
                  </p>
                )}

                <ul className="mb-8 flex-1 space-y-3 text-[14px] text-muted-foreground">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <LuCheck className="h-4 w-4 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/register"
                  className={`block w-full rounded-2xl py-3.5 text-center text-[15px] font-bold transition-all ${
                    plan.isRecommended
                      ? "bg-primary text-white shadow-lg hover:bg-primary/90"
                      : "border border-border bg-muted/40 text-heading hover:bg-primary hover:text-white hover:border-primary"
                  }`}
                >
                  {plan.buttonText}
                </Link>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/analytics"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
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
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              التكاملات
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}