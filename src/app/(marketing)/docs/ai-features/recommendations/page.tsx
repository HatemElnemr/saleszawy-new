import React from "react";
import Link from "next/link";
import { 
  LuSparkles, 
  LuMessageSquareHeart, 
  LuLightbulb, 
  LuGlobe, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function RecommendationsDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <Link className="transition-colors hover:text-foreground" href="/docs/ai-features">مميزات الذكاء الاصطناعي</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">التوصيات التلقائية</span>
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
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-yellow-500/20 bg-yellow-500/10 text-yellow-400">
            <LuSparkles className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-heading md:text-[48px]">
            التوصيات التلقائية
          </h1>
          <p className="max-w-[600px] text-[17px] leading-[1.8] text-muted-foreground">
            دع المساعد &quot;سليمان&quot; يقدم لك النصوص والنصائح الاحترافية المدعومة بالبحث الحي لتعزيز المبيعات.
          </p>
        </div>

        {/* Content Section */}
        <section className="space-y-6 mb-12">
          
          {/* Card 1: Perfect Pitch */}
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30 spotlight">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-500/10 text-pink-400">
                <LuMessageSquareHeart className="h-5 w-5" />
              </div>
              <h3 className="text-[18px] font-bold text-heading">
                الرسالة المثالية (Perfect Pitch)
              </h3>
            </div>
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              المساعد <strong className="text-heading font-bold">&quot;سليمان&quot;</strong> يكتب للموظف سكريبتات واتساب ذكية ومفصلة على مقاس كل عميل بناءً على تحليل شخصيته واحتياجاته لضمان أعلى نسبة استجابة.
            </p>
          </div>

          {/* Card 2: Pro Tips */}
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30 spotlight">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
                <LuLightbulb className="h-5 w-5" />
              </div>
              <h3 className="text-[18px] font-bold text-heading">
                نصائح احترافية (Pro Tips)
              </h3>
            </div>
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              يعطي النظام نصائح احترافية لحظية، كأن ينصح الموظف بإرسال فيديو توضيحي لكسر الجليد أو الانتظار لبعض الوقت قبل الرد لإظهار الاحترافية.
            </p>
          </div>

          {/* Card 3: Google Search Grounding */}
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30 spotlight">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <LuGlobe className="h-5 w-5" />
              </div>
              <h3 className="text-[18px] font-bold text-heading">
                البحث الحي (Google Search Grounding)
              </h3>
            </div>
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              يدعم النظام خاصية <strong className="text-heading font-bold">Google Search Grounding</strong> ليقوم الذكاء الاصطناعي بالبحث الحي في الإنترنت لتقديم توصيات للعميل مبنية على حقائق وأسعار السوق الحالية.
            </p>
          </div>

        </section>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/ai-features/analysis"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              تحليل المحادثات
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/crm"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              إدارة العملاء CRM
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}