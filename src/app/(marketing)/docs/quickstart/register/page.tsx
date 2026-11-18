import React from "react";
import Link from "next/link";
import { 
  LuUsers, 
  LuLink, 
  LuShare2, 
  LuShieldCheck, 
  LuChevronLeft, 
  LuCircleCheck 
} from "react-icons/lu";

export default function RegisterDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20 animate-in fade-in duration-500">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-heading" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <Link className="transition-colors hover:text-heading" href="/docs/quickstart">البدء السريع</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-heading font-medium">إنشاء حساب</span>
      </nav>

      {/* Meta Info Bar */}
      <div className="mb-8 flex flex-wrap items-center gap-3 text-[12px]">
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground">
          🕐 3 دقائق قراءة
        </span>
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground">
          📅 آخر تحديث: أبريل 2026
        </span>
      </div>

      <div className="space-y-12">
        
        {/* Header Section */}
        <div className="mb-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
            <LuUsers className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[32px] sm:text-[36px] md:text-[48px] leading-tight font-black text-heading">
            إنشاء حساب وإدارة الموظفين
          </h1>
          <p className="max-w-[600px] text-[15px] sm:text-[17px] leading-[1.8] text-muted-foreground">
            تعرف على كيفية إعداد حسابات الشركة، الروابط التسويقية، ونظام العمولات المتقدم.
          </p>
        </div>

        {/* Content Sections */}
        <section className="space-y-6">

          {/* Section 1: General Company Link */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[13px] font-black text-primary-foreground shadow-glow-primary">
                1
              </div>
              <h3 className="text-[17px] sm:text-[18px] font-bold text-heading">رابط الشركة العام</h3>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
              <div className="flex items-center gap-3">
                <LuLink className="h-5 w-5 text-green-400 shrink-0" />
                <p className="text-[15px] font-bold text-heading">تخصيص الحملات الإعلانية</p>
              </div>
              <p className="text-[14px] leading-relaxed text-muted-foreground">
                النظام يوفر <strong className="text-heading font-bold">رابط الشركة العام</strong> الذي يتم وضعه في الحملات الإعلانية. أي عميل يسجل من خلال هذا الرابط يظهر فوراً في لوحة التحكم (<span className="font-mono text-xs text-primary">Dashboard</span>) لسهولة التوزيع والمتابعة.
              </p>
            </div>
          </div>

          {/* Section 2: Personal Marketing Link */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[13px] font-black text-primary-foreground shadow-glow-primary">
                2
              </div>
              <h3 className="text-[17px] sm:text-[18px] font-bold text-heading">رابط التسويق الشخصي</h3>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
              <div className="flex items-center gap-3">
                <LuShare2 className="h-5 w-5 text-amber-400 shrink-0" />
                <p className="text-[15px] font-bold text-heading">حفظ حقوق الموظفين</p>
              </div>
              <p className="text-[14px] leading-relaxed text-muted-foreground">
                يوجد <strong className="text-heading font-bold">رابط تسويق شخصي</strong> لكل موظف. بمجرد أن يسجل العميل منه، يتم ربط العميل تلقائياً بحساب الموظف لحفظ حقه في العمولة دون أي تدخل يدوي.
              </p>
            </div>
          </div>

          {/* Section 3: Employee Management & Commissions */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[13px] font-black text-primary-foreground shadow-glow-primary">
                3
              </div>
              <h3 className="text-[17px] sm:text-[18px] font-bold text-heading">إدارة الموظفين والعمولات</h3>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <LuShieldCheck className="h-5 w-5 text-purple-400 shrink-0" />
                <p className="text-[15px] font-bold text-heading">قواعد العمولات متعددة المستويات</p>
              </div>
              <p className="text-[14px] leading-relaxed text-muted-foreground">
                يستطيع الأدمن (المدير) إضافة الموظفين وإنشاء قواعد عمولات متعددة المستويات (<span className="font-mono text-xs text-primary">Multi-tier Structure</span>) تتحسب تلقائياً بناءً على المبيعات المحققة.
              </p>
              <ul className="space-y-3 text-[14px] text-muted-foreground pt-2 border-t border-border">
                <li className="flex items-start gap-3">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>إضافة وتحديد صلاحيات كل موظف بدقة.</span>
                </li>
                <li className="flex items-start gap-3">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>إعداد نسب العمولات تلقائياً لتحفيز فريق المبيعات.</span>
                </li>
              </ul>
            </div>
          </div>

        </section>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:bg-card/80"
          href="/docs/quickstart"
        >
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 rtl:rotate-180" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              البدء السريع
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left transition-all hover:border-primary/40 hover:bg-card/80"
          href="/docs/quickstart/setup"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              إعداد النظام
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}