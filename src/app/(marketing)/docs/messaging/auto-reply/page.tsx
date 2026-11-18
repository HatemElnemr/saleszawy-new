import React from "react";
import Link from "next/link";
import { 
  LuReplyAll, 
  LuBot, 
  LuVideo, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function AutoReplyDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <Link className="transition-colors hover:text-foreground" href="/docs/messaging">المحادثات والرسائل</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">الرد التلقائي</span>
      </nav>

      {/* Meta Info Bar */}
      <div className="mb-8 flex flex-wrap items-center gap-3 text-[12px]">
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          🕐 3 دقائق قراءة
        </span>
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          📅 آخر تحديث: أبريل 2026
        </span>
      </div>

      <div className="prose-docs space-y-12">
        
        {/* Header Section */}
        <div className="mb-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/25 bg-blue-500/10 text-blue-400">
            <LuReplyAll className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-heading md:text-[48px]">
            الرد التلقائي والجدولة
          </h1>
          <p className="max-w-[600px] text-[17px] leading-[1.8] text-muted-foreground">
            أتمتة الردود وجدولة الاجتماعات لتوفير الوقت وزيادة الإنتاجية.
          </p>
        </div>

        {/* Content Section */}
        <section className="space-y-6 mb-12">
          
          {/* Feature 1: Suliman AI Bot */}
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30 spotlight">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <LuBot className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-[20px] font-bold text-heading">ردود المساعد &quot;سليمان&quot; الذكية</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  المساعد <strong className="text-heading font-bold">&quot;سليمان&quot;</strong> يجهز للموظف الردود المناسبة تلقائياً بناءً على موقف العميل وسياق المحادثة، ليكون الموظف جاهزاً للرد بضغطة واحدة.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 2: Automated Meeting Links */}
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-red-500/30 spotlight">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
                <LuVideo className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-[20px] font-bold text-heading">الروابط الآلية للاجتماعات</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  يقوم النظام بإنشاء روابط اجتماعات <strong className="text-heading font-bold">Zoom أو Google Meet</strong> أوتوماتيكياً ويرسلها في رسالة واتساب للعميل دون تدخل يدوي لجدولة اللقاءات بكفاءة.
                </p>
              </div>
            </div>
          </div>

        </section>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/messaging/templates"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              القوالب الجاهزة
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/integrations/whatsapp"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              WhatsApp Business
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}