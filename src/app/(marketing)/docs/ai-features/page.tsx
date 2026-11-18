import React from "react";
import Link from "next/link";
import { 
  LuBot, 
  LuSparkles, 
  LuMessageSquare, 
  LuBrain, 
  LuTrendingUp, 
  LuZap, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function AiFeaturesDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">مميزات الذكاء الاصطناعي</span>
      </nav>

      {/* Meta Info Bar */}
      <div className="mb-8 flex flex-wrap items-center gap-3 text-[12px]">
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          🕐 8 دقائق قراءة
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
            مميزات الذكاء الاصطناعي
          </h1>
          <p className="max-w-[650px] text-[17px] leading-[1.8] text-muted-foreground">
            قلب سيلزاوي النابض — نظام ذكاء اصطناعي متقدم يتولى عملية البيع بالكامل، من أول رسالة حتى إتمام الصفقة.
          </p>
        </div>

        {/* Main Feature Highlight */}
        <section className="mb-12">
          <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-background p-8 shadow-card">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(192,132,252,0.15),transparent_60%)] pointer-events-none"></div>
            <div className="relative z-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[12px] font-bold text-primary">
                <LuSparkles className="h-3.5 w-3.5" />
                المميزة الرئيسية
              </div>
              <h2 className="mb-3 text-[28px] font-extrabold text-heading">
                البائع الذكي AI Agent
              </h2>
              <p className="mb-6 max-w-[600px] text-[15px] leading-relaxed text-muted-foreground">
                وكيل ذكاء اصطناعي يعمل باستمرار، يفهم احتياجات عملائك، يجيب على استفساراتهم، ويوجههم نحو الشراء — بأسلوب بشري وطبيعي تماماً.
              </p>
              
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="flex items-center gap-2 rounded-xl border border-primary/10 bg-primary/5 px-3 py-2 text-[13px] text-foreground/80 font-medium">
                  <span className="text-primary font-bold">✓</span> يفهم العربية
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-primary/10 bg-primary/5 px-3 py-2 text-[13px] text-foreground/80 font-medium">
                  <span className="text-primary font-bold">✓</span> يتعلم تلقائياً
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-primary/10 bg-primary/5 px-3 py-2 text-[13px] text-foreground/80 font-medium">
                  <span className="text-primary font-bold">✓</span> يعمل 24/7
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-primary/10 bg-primary/5 px-3 py-2 text-[13px] text-foreground/80 font-medium">
                  <span className="text-primary font-bold">✓</span> لا يتعب أبداً
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities Grid */}
        <section className="mb-12">
          <h2 className="mb-6 text-[22px] font-bold text-heading">
            القدرات الأساسية
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/30">
              <div className="mb-3 text-primary">
                <LuMessageSquare className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-[15px] font-bold text-heading">
                محادثات طبيعية
              </h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                يفهم النظام السياق العربي ويرد بأسلوب بشري طبيعي ومناسب لنبرة علامتك التجارية.
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/30">
              <div className="mb-3 text-blue-500">
                <LuBrain className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-[15px] font-bold text-heading">
                تأهيل العملاء تلقائياً
              </h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                يطرح الأسئلة الصحيحة، يجمع البيانات، ويصنف العملاء حسب جاهزيتهم للشراء.
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/30">
              <div className="mb-3 text-success">
                <LuTrendingUp className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-[15px] font-bold text-heading">
                التعلم المستمر
              </h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                كلما زاد عدد المحادثات، تحسّن أداء النظام وزادت دقة ردوده.
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/30">
              <div className="mb-3 text-amber">
                <LuZap className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-[15px] font-bold text-heading">
                ردود فورية
              </h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                يرد على العملاء في أقل من ثانية، في أي وقت من الليل أو النهار.
              </p>
            </div>

          </div>
        </section>

        {/* Interactive Simulation Chat Preview */}
        <section className="mb-12">
          <h2 className="mb-6 text-[22px] font-bold text-heading">
            كيف تبدو المحادثة مع AI؟
          </h2>
          <div className="overflow-hidden rounded-3xl border border-border bg-background shadow-card">
            <div className="border-b border-border bg-muted/50 px-5 py-3">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success"></div>
                <span className="text-[12px] text-muted-foreground">WhatsApp — محادثة مباشرة</span>
              </div>
            </div>
            <div className="space-y-4 p-6 font-mono text-[13px]">
              
              <div className="flex justify-end">
                <div className="max-w-[75%] rounded-2xl rounded-tr-none border border-border bg-secondary p-4 text-secondary-foreground shadow-sm">
                  <div className="mb-1.5 text-[11px] font-bold text-muted-foreground font-sans">
                    عميل
                  </div>
                  <div style={{ whiteSpace: "pre-line" }}>
                    السلام عليكم، عندكم منتج لإدارة المبيعات؟
                  </div>
                </div>
              </div>

              <div className="flex justify-start">
                <div className="max-w-[75%] rounded-2xl rounded-tl-none border border-primary/20 bg-primary/10 p-4 text-foreground shadow-sm">
                  <div className="mb-1.5 text-[11px] font-bold text-primary font-sans">
                    AI سيلزاوي
                  </div>
                  <div style={{ whiteSpace: "pre-line" }}>
                    وعليكم السلام! أهلاً بك 😊
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/quickstart/first-chat"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              أول محادثة مع AI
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