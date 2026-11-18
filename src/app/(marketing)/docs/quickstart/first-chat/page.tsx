import React from "react";
import Link from "next/link";
import { 
  LuMessageCircle, 
  LuSparkles, 
  LuBot, 
  LuTarget, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function FirstChatDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <Link className="transition-colors hover:text-foreground" href="/docs/quickstart">البدء السريع</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">أول محادثة مع AI</span>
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
            <LuMessageCircle className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-heading md:text-[48px]">
            أول محادثة مع AI
          </h1>
          <p className="max-w-[600px] text-[17px] leading-[1.8] text-muted-foreground">
            اكتشف كيف يساعدك المساعد الذكي &quot;سليمان&quot; في غلق الصفقات وكيف يعمل كموظف مبيعات متكامل.
          </p>
        </div>

        {/* Content Sections */}
        <section className="space-y-6 mb-12">
          
          {/* Card 1: Suliman Assistant & Interactive Chat Box */}
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30 spotlight">
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <LuSparkles className="h-6 w-6" />
              </div>
              <div>
                <h3 className="mb-2 text-[20px] font-bold text-heading">
                  المساعد الذكي &quot;سليمان&quot;
                </h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  يستطيع الموظف بدء الدردشة مع المساعد الذكي &quot;سليمان&quot; ليقوم بتحليل حالة العميل وتقديم نصائح دقيقة وفعالة لغلق الصفقة بنجاح بناءً على معطيات المحادثة.
                </p>
              </div>
            </div>

            {/* Interactive Chat Mockup */}
            <div className="rounded-2xl border border-border bg-background p-5 font-mono text-[13px] text-foreground/80 shadow-inner">
              <div className="mb-3 text-muted-foreground text-[11px]">
                مثال تفاعلي:
              </div>
              
              {/* User Message */}
              <div className="flex items-start gap-3 mb-4">
                <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center flex-shrink-0 text-[10px] text-foreground font-sans">
                  أنت
                </div>
                <div className="bg-secondary text-secondary-foreground rounded-2xl rounded-tr-none p-3.5 max-w-[80%] shadow-sm">
                  العميل متردد بسبب السعر، كيف أرد عليه؟
                </div>
              </div>

              {/* AI Response */}
              <div className="flex items-start gap-3 flex-row-reverse">
                <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">
                  <LuBot className="w-4 h-4" />
                </div>
                <div className="bg-primary/5 border border-primary/10 rounded-2xl rounded-tl-none p-3.5 max-w-[80%] text-foreground/90">
                  العميل أبدى إشارة شراء مبدئية. ركّز على القيمة بدلاً من السعر، يمكنك إرسال دراسة الحالة التي توضح العائد على الاستثمار...
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: AI Replacement */}
          <div className="rounded-3xl border border-teal/20 bg-teal-soft/30 p-6 md:p-8 shadow-card transition-all">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal/10 text-teal">
                <LuTarget className="h-6 w-6" />
              </div>
              <div>
                <h3 className="mb-2 text-[20px] font-bold text-heading">
                  الموظف الرقمي (AI Replacement)
                </h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  يمكن للإدارة توظيف الذكاء الاصطناعي كموظف مبيعات كامل <strong className="text-heading font-bold">(AI Replacement)</strong> يمتلك عملاء خاصين به ويتواصل معهم بشكل مستقل من البداية حتى إتمام البيع، مع إمكانية متابعة أدائه في أي وقت.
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
          href="/docs/quickstart/setup"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              إعداد النظام
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/ai-features/agent"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              البائع الذكي AI
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}