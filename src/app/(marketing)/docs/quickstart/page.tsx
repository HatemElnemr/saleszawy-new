import React from "react";
import Link from "next/link";
import { 
  LuZap, 
  LuInfo, 
  LuChevronLeft, 
  LuCircleCheck, 
  LuMessageSquare, 
  LuMail, 
  LuBriefcase, 
  LuPlug, 
  LuTriangleAlert 
} from "react-icons/lu";

export default function QuickstartPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20 animate-in fade-in duration-500">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-heading" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-heading font-medium">البدء السريع</span>
      </nav>

      {/* Meta Info Bar */}
      <div className="mb-8 flex flex-wrap items-center gap-3 text-[12px]">
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground">
          🕐 5 دقائق قراءة
        </span>
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground">
          📅 آخر تحديث: أبريل 2026
        </span>
      </div>

      <div className="space-y-12">
        
        {/* Header Section */}
        <div className="mb-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-400">
            <LuZap className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[32px] sm:text-[36px] md:text-[48px] leading-tight font-black text-heading">
            البدء السريع
          </h1>
          <p className="max-w-[600px] text-[15px] sm:text-[17px] leading-[1.8] text-muted-foreground">
            ابدأ مع سيلزاوي في أقل من 5 دقائق — من إنشاء الحساب إلى أول محادثة بالذكاء الاصطناعي.
          </p>
        </div>

        {/* Info Callout Box */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5">
          <LuInfo className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
          <div>
            <p className="mb-1 text-[14px] font-bold text-blue-300">قبل أن تبدأ</p>
            <p className="text-[13px] leading-relaxed text-muted-foreground">
              تأكد من توفر بريد إلكتروني نشط ورقم هاتف لتفعيل الحساب. لا تحتاج لأي خبرة تقنية سابقة.
            </p>
          </div>
        </div>

        {/* Step-by-Step Sections */}
        <section className="space-y-10">
          <h2 className="text-[20px] sm:text-[22px] font-bold text-heading">الخطوات الأساسية</h2>

          {/* Step 1: Create Account */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[13px] font-black text-primary-foreground shadow-glow-primary">
                1
              </div>
              <h3 className="text-[17px] sm:text-[18px] font-bold text-heading">إنشاء الحساب</h3>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <ol className="space-y-3 text-[14px] text-muted-foreground">
                <li className="flex items-start gap-3">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>
                    اذهب إلى <span className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-xs text-primary border border-primary/20">/register</span> وأدخل بياناتك الأساسية.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>سيصلك بريد تفعيل — افتحه وانقر على رابط التفعيل.</span>
                </li>
                <li className="flex items-start gap-3">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>أكمل ملف شركتك: الاسم، القطاع، وعدد الموظفين.</span>
                </li>
              </ol>
            </div>
          </div>

          {/* Step 2: Choose Plan */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[13px] font-black text-primary-foreground shadow-glow-primary">
                2
              </div>
              <h3 className="text-[17px] sm:text-[18px] font-bold text-heading">اختيار الخطة</h3>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="mb-4 text-[14px] leading-relaxed text-muted-foreground">
                ستُوجَّه إلى صفحة الخطط. اختر الخطة المناسبة لحجم عملك:
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-border p-4 text-center bg-background/50">
                  <div className="mb-1 text-[11px] text-muted-foreground font-semibold">للبدء</div>
                  <div className="text-[15px] font-bold text-heading">الماسية</div>
                  <div className="text-[13px] text-muted-foreground mt-1">2,000 ج.م / شهرياً</div>
                </div>
                <div className="rounded-xl border border-primary/40 bg-primary/10 p-4 text-center shadow-sm">
                  <div className="mb-1 text-[11px] text-primary font-bold">الأشهر</div>
                  <div className="text-[15px] font-black text-heading">المقترحة</div>
                  <div className="text-[13px] text-primary font-semibold mt-1">3,500 ج.م / شهرياً</div>
                </div>
                <div className="rounded-xl border border-border p-4 text-center bg-background/50">
                  <div className="mb-1 text-[11px] text-muted-foreground font-semibold">للشركات</div>
                  <div className="text-[15px] font-bold text-heading">المخصصة</div>
                  <div className="text-[13px] text-muted-foreground mt-1">4,000 ج.م / شهرياً</div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3: Connect Communication Channel */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[13px] font-black text-primary-foreground shadow-glow-primary">
                3
              </div>
              <h3 className="text-[17px] sm:text-[18px] font-bold text-heading">ربط قناة التواصل</h3>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="mb-4 text-[14px] text-muted-foreground">من الإعدادات، اختر قناتك المفضلة:</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-background p-4 text-center hover:border-primary/30 transition-all">
                  <LuMessageSquare className="text-2xl text-teal-400" />
                  <span className="text-[12px] font-semibold text-heading">WhatsApp Business</span>
                </div>
                <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-background p-4 text-center hover:border-primary/30 transition-all">
                  <LuMail className="text-2xl text-primary" />
                  <span className="text-[12px] font-semibold text-heading">البريد الإلكتروني</span>
                </div>
                <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-background p-4 text-center hover:border-primary/30 transition-all">
                  <LuBriefcase className="text-2xl text-purple-400" />
                  <span className="text-[12px] font-semibold text-heading">Slack</span>
                </div>
                <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-background p-4 text-center hover:border-primary/30 transition-all">
                  <LuPlug className="text-2xl text-amber-400" />
                  <span className="text-[12px] font-semibold text-heading">إضافة مخصصة</span>
                </div>
              </div>
            </div>
          </div>

          {/* Step 4: Enable AI Agent */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[13px] font-black text-primary-foreground shadow-glow-primary">
                4
              </div>
              <h3 className="text-[17px] sm:text-[18px] font-bold text-heading">تفعيل البائع الذكي AI</h3>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
              <p className="text-[14px] leading-relaxed text-muted-foreground">
                من قسم <strong className="text-heading font-bold">AI Agent</strong>، قم بتفعيل البائع الذكي وادخل معلومات منتجاتك أو خدماتك. النظام سيبدأ فوراً في الرد على العملاء بالطريقة التي تحددها.
              </p>
              <div className="flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                <LuTriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <p className="text-[13px] text-muted-foreground leading-relaxed">
                  يُنصح بمراجعة أول 10 محادثات يدوياً للتأكد من دقة ردود النظام وتعديل التعليمات إن لزم.
                </p>
              </div>
            </div>
          </div>

        </section>

        {/* Code Example Snippet Preview */}
        <section className="space-y-4">
          <h2 className="text-[20px] sm:text-[22px] font-bold text-heading">مثال على رسالة ترحيب تلقائية</h2>
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-5 py-3">
              <div className="h-2.5 w-2.5 rounded-full bg-red-500/60"></div>
              <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60"></div>
              <div className="h-2.5 w-2.5 rounded-full bg-green-500/60"></div>
              <span className="mr-2 font-mono text-[12px] text-muted-foreground">welcome-template.json</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-primary" dir="ltr">
{`{
  "welcome_message": "أهلاً بك! معك مساعد المبيعات الذكي من سيلزاوي. كيف يمكنني مساعدتك في تطوير مبيعات شركتك اليوم؟",
  "auto_reply": true,
  "handoff_to_human": false
}`}
            </pre>
          </div>
        </section>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:bg-card/80"
          href="/docs/introduction"
        >
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 rtl:rotate-180" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              مقدمة عن سيلزاوي
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left transition-all hover:border-primary/40 hover:bg-card/80"
          href="/docs/ai-features"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              مميزات الذكاء الاصطناعي
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}