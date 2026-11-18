import React from "react";
import Link from "next/link";
import { 
  LuCodeXml, 
  LuGlobe, 
  LuCopy, 
  LuKey, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function ApiDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">واجهة API</span>
      </nav>

      {/* Meta Info Bar */}
      <div className="mb-8 flex flex-wrap items-center gap-3 text-[12px]">
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          🕐 10 دقائق قراءة
        </span>
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          📅 آخر تحديث: أبريل 2026
        </span>
      </div>

      <div className="prose-docs space-y-12">
        
        {/* Header Section */}
        <div className="mb-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-green-500/25 bg-green-500/10 text-green-400">
            <LuCodeXml className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-heading md:text-[48px]">
            واجهة البرمجة API
          </h1>
          <p className="max-w-162.5 text-[17px] leading-[1.8] text-muted-foreground">
            ادمج سيلزاوي مع أي نظام أو تطبيق خاص بك باستخدام واجهة برمجية RESTful سهلة الاستخدام.
          </p>
        </div>

        {/* Base URL Section */}
        <section className="space-y-4">
          <h2 className="text-[22px] font-bold text-heading">عنوان القاعدة Base URL</h2>
          <div className="flex min-w-0 items-center gap-2 overflow-hidden rounded-3xl border border-border bg-[#0a0a0a] shadow-card sm:gap-3">
            <div className="flex shrink-0 items-center gap-2 border-l border-border bg-muted/20 px-3 py-4 text-muted-foreground sm:px-6">
              <LuGlobe className="h-4 w-4" />
            </div>
            <code className="min-w-0 flex-1 overflow-x-auto py-4 font-mono text-[12px] text-green-400 sm:text-[14px]" dir="ltr">
              https://api.salesawy.com/v1
            </code>
            <button 
              className="shrink-0 px-3 py-4 text-muted-foreground transition-colors hover:text-foreground sm:px-6"
              aria-label="نسخ الرابط"
            >
              <LuCopy className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Authentication Section */}
        <section className="space-y-4">
          <h2 className="text-[22px] font-bold text-heading">المصادقة Authentication</h2>
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            جميع الطلبات تحتاج إلى مفتاح API في الـ Header. يمكنك إنشاء مفتاح من <span className="text-primary font-medium">الإعدادات → واجهة API → إنشاء مفتاح جديد</span>.
          </p>
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
            <div className="flex items-center justify-between border-b border-border bg-muted/30 px-6 py-3.5">
              <div className="flex items-center gap-2">
                <LuKey className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="font-mono text-[12px] text-muted-foreground">HTTP Header</span>
              </div>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-[1.9] text-foreground/80" dir="ltr">
              Authorization: Bearer YOUR_API_KEY
            </pre>
          </div>
        </section>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/integrations/email"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              البريد الإلكتروني
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/security"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              الأمان والخصوصية
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}