import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { 
  LuSparkles, 
  LuStar, 
  LuBuilding, 
  LuUser, 
  LuZap, 
  LuBot, 
  LuUsers, 
  LuCodeXml, 
  LuCircleHelp,
} from "react-icons/lu";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "توثيق منصة سيلزواي",
  description:
    "دليل سيلزواي لاستخدام CRM، إدارة العملاء، أتمتة واتساب، ومزايا منصة المبيعات.",
  alternates: {
    canonical: "/docs",
  },
};

export default function DocsHubPage() {
  return (
    <div className="min-h-screen px-6 py-16 md:px-12 lg:px-16 xl:px-20">
      
      {/* Hero Section */}
      <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-[13px] font-bold text-primary">
            <LuSparkles className="h-3.5 w-3.5"/>
            التوثيق الرسمي لمنصة سيلزاوي
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-foreground md:text-[52px] lg:text-[64px]">
            مرحباً بك في<br />
            <span className="text-gradient-brand">توثيق سيلزاوي</span>
          </h1>
          <p className="max-w-150 text-[16px] leading-relaxed text-muted-foreground md:text-[18px]">
            دليلك الشامل لفهم وإتقان منصة سيلزاوي — مساعد الذكاء الاصطناعي الأول للمبيعات في العالم العربي.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/5 px-3 py-1.5 text-[12px] text-muted-foreground">
              <LuStar className="h-3 w-3 text-amber-400"/> الإصدار 2.0
            </span>
            <span className="rounded-lg border border-green-500/20 bg-green-500/10 px-3 py-1.5 text-[12px] text-green-400">
              آخر تحديث: أبريل 2026
            </span>
            <span className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-[12px] text-blue-400">
              عربي بالكامل
            </span>
          </div>
        </div>

        {/* Quick Shortcut Cards */}
        <div className="flex flex-col gap-4 sm:flex-row lg:col-span-5 lg:flex-col">
          <Link className="group flex-1" href="/docs/quickstart/register">
            <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-foreground group-hover:text-primary transition-colors">
                  <LuBuilding className="h-6 w-6"/>
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-foreground group-hover:text-primary transition-colors">شرح الشركة</h3>
                  <p className="text-[12px] text-muted-foreground">دليل تهيئة وإدارة حساب الشركة، الموظفين والعمولات</p>
                </div>
              </div>
            </div>
          </Link>

          <Link className="group flex-1" href="/docs/quickstart/first-chat">
            <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/30 hover:bg-purple-500/5">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-foreground group-hover:text-purple-400 transition-colors">
                  <LuUser className="h-6 w-6"/>
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-foreground group-hover:text-purple-400 transition-colors">شرح الموظف</h3>
                  <p className="text-[12px] text-muted-foreground">دليل بدء المبيعات، المحادثات واستخدام المساعد الذكي</p>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Start From Here Cards */}
      <div className="mb-14">
        <h2 className="mb-6 text-[20px] font-bold text-foreground">ابدأ من هنا</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { title: "البدء السريع", desc: "أنشئ حسابك وابدأ خلال 5 دقائق", href: "/docs/quickstart", icon: LuZap, color: "text-amber-400" },
            { title: "البائع الذكي AI", desc: "تعرف على قدرات الذكاء الاصطناعي", href: "/docs/ai-features", icon: LuBot, color: "text-purple-400" },
            { title: "إدارة العملاء CRM", desc: "نظام متكامل لإدارة علاقات العملاء", href: "/docs/crm", icon: LuUsers, color: "text-blue-400" },
            { title: "واجهة API", desc: "تكامل برمجي كامل مع منصتك", href: "/docs/api", icon: LuCodeXml, color: "text-green-400" },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link className="group block h-full" href={`${card.href}`} key={card.title}>
                <div className="relative h-full overflow-hidden rounded-2xl border border-white/5 bg-card p-5 transition-all duration-300 hover:-translate-y-1">
                  <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 ${card.color}`}>
                    <Icon className="h-5 w-5"/>
                  </div>
                  <h3 className="mb-1 text-[15px] font-bold text-foreground">{card.title}</h3>
                  <p className="mb-4 text-[12px] leading-relaxed text-muted-foreground">{card.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Help Banner Section */}
      <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-linear-to-br from-card to-background p-8">
        <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h3 className="mb-2 text-[20px] font-bold text-foreground">لم تجد ما تبحث عنه؟</h3>
            <p className="text-[14px] text-muted-foreground">فريق الدعم الفني متاح على مدار الساعة لمساعدتك</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button asChild variant="soft" className="w-full sm:w-auto">
              <Link href="/contact">تواصل معنا</Link>
            </Button>
            <Button asChild variant="brand" className="w-full sm:w-auto">
              <Link className="flex items-center gap-2" href="/docs/faq">
                <LuCircleHelp/> الأسئلة الشائعة
              </Link>
            </Button>
          </div>
        </div>
      </div>

    </div>
  );
}