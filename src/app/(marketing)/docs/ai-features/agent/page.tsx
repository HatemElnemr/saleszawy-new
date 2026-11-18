import React from "react";
import Link from "next/link";
import { 
  LuBot, 
  LuTarget, 
  LuActivity, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function AiAgentDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <Link className="transition-colors hover:text-foreground" href="/docs/ai-features">مميزات الذكاء الاصطناعي</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">البائع الذكي AI</span>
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
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
            <LuBot className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-heading md:text-[48px]">
            البائع الذكي AI
          </h1>
          <p className="max-w-[600px] text-[17px] leading-[1.8] text-muted-foreground">
            اكتشف كيف يمكن للذكاء الاصطناعي أن يعمل كفرد أساسي في فريق المبيعات الخاص بك.
          </p>
        </div>

        {/* Content Sections */}
        <section className="space-y-6 mb-12">
          
          {/* Card 1: AI Replacement */}
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30 spotlight">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                <LuTarget className="h-6 w-6" />
              </div>
              <div>
                <h3 className="mb-2 text-[20px] font-bold text-heading">
                  الموظف البديل (AI Replacement)
                </h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  ميزة <strong className="text-heading font-bold">AI Replacement</strong> تجعل الذكاء الاصطناعي يعمل كفرد حقيقي من فريق المبيعات، حيث يمتلك عملاء خاصين به ومهام محددة يقوم بتنفيذها على مدار الساعة دون كلل.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Mission Control */}
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30 spotlight">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-success/10 text-success">
                <LuActivity className="h-6 w-6" />
              </div>
              <div>
                <h3 className="mb-2 text-[20px] font-bold text-heading">
                  غرفة العمليات (Mission Control)
                </h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  يمكن للأدمن مراقبة نشاط البائع الذكي لحظة بلحظة من خلال <strong className="text-heading font-bold">&quot;غرفة العمليات&quot;</strong> تماماً كما يراقب أداء الموظف البشري، مما يضمن التزام الذكاء الاصطناعي بمعايير وأهداف الشركة.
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
          href="/docs/ai-features"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              مميزات الذكاء الاصطناعي
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/ai-features/analysis"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              تحليل المحادثات
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}