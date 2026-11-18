import React from "react";
import Link from "next/link";
import { 
  LuTrendingUp, 
  LuBrainCircuit, 
  LuTarget, 
  LuFileSearch, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function AnalysisDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <Link className="transition-colors hover:text-foreground" href="/docs/ai-features">مميزات الذكاء الاصطناعي</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">تحليل المحادثات</span>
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
        <div className="mb-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/15 text-primary">
            <LuTrendingUp className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-heading md:text-[48px]">
            تحليل المحادثات المتقدم
          </h1>
          <p className="max-w-[600px] text-[17px] leading-[1.8] text-muted-foreground">
            تقييم نفسي وتحليلي لكل عميل لاكتشاف إشارات الشراء وتقديم تقارير تدقيق شاملة.
          </p>
        </div>

        {/* Content Cards Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-12">
          
          {/* Card 1: Strategy Hub */}
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30 spotlight">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <LuBrainCircuit className="h-5 w-5" />
              </div>
              <h3 className="text-[18px] font-bold text-heading">
                استوديو الاستراتيجية
              </h3>
            </div>
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              أداة <strong className="text-heading font-bold">&quot;استوديو الاستراتيجية&quot; (The Strategy Hub)</strong> تقوم بعمل تحليل سيكولوجي للعميل، وتوفر للموظف <strong className="text-heading font-bold">&quot;مقياس جاهزية الشراء&quot;</strong> كنسبة مئوية ليعرف مدى قرب العميل من اتخاذ القرار.
            </p>
          </div>

          {/* Card 2: Buying Signals */}
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30 spotlight">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success">
                <LuTarget className="h-5 w-5" />
              </div>
              <h3 className="text-[18px] font-bold text-heading">
                اكتشاف إشارات الشراء
              </h3>
            </div>
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              يقوم النظام باكتشاف <strong className="text-heading font-bold">&quot;إشارات الشراء&quot;</strong> من كلام العميل بشكل ذكي، ويقترح خطة مبيعات رئيسية لطريقة التعامل معه لضمان إتمام الصفقة.
            </p>
          </div>

          {/* Card 3: AI Audit Reports (Full Width) */}
          <div className="md:col-span-2 rounded-3xl border border-amber-500/20 bg-amber-500/5 p-6 md:p-8 shadow-card transition-all hover:border-amber-500/40">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400">
                <LuFileSearch className="h-5 w-5" />
              </div>
              <h3 className="text-[18px] font-bold text-heading">
                تقارير التدقيق الإدارية (AI Audit)
              </h3>
            </div>
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              يقدم النظام <strong className="text-heading font-bold">&quot;تقارير تدقيق إدارية&quot;</strong> للأدمن تقيّم أداء الفريق وتحلل أسلوب الموظفين وتحدد أفضل أوقات قفل الصفقات لتعظيم الأرباح.
            </p>
          </div>

        </div>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/ai-features/agent"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              البائع الذكي AI
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/ai-features/recommendations"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              التوصيات التلقائية
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}