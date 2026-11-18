import React from "react";
import Link from "next/link";
import { 
  LuCircleHelp, 
  LuMessageSquare, 
  LuMail, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function FaqDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">الأسئلة الشائعة</span>
      </nav>

      {/* Meta Info Bar */}
      <div className="mb-8 flex flex-wrap items-center gap-3 text-[12px]">
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          🕐 6 دقائق قراءة
        </span>
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          📅 آخر تحديث: أبريل 2026
        </span>
      </div>

      <div className="prose-docs space-y-12">
        
        {/* Header Section */}
        <div className="mb-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
            <LuCircleHelp className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-heading md:text-[48px]">
            الأسئلة الشائعة
          </h1>
          <p className="max-w-[600px] text-[17px] leading-[1.8] text-muted-foreground">
            إجابات شاملة لأكثر الأسئلة التي يسألها مستخدمو سيلزاوي.
          </p>
        </div>

        {/* FAQ Sections */}
        <div className="space-y-12">
          
          {/* Section 1: General */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-border"></div>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-[13px] font-bold text-primary">
                عام
              </span>
              <div className="h-px flex-1 bg-border"></div>
            </div>
            
            <div className="space-y-4">
              <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30">
                <h3 className="mb-3 text-[16px] font-bold text-heading">ما الفرق بين سيلزاوي وأنظمة CRM الأخرى؟</h3>
                <p className="text-[14px] leading-relaxed text-muted-foreground">
                  سيلزاوي يجمع بين CRM التقليدي وبائع ذكاء اصطناعي في منصة واحدة. بدلاً من مجرد تخزين بيانات العملاء، يتولى النظام نفسه التواصل معهم وإتمام الصفقات.
                </p>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30">
                <h3 className="mb-3 text-[16px] font-bold text-heading">هل يدعم النظام اللغة العربية؟</h3>
                <p className="text-[14px] leading-relaxed text-muted-foreground">
                  نعم، النظام مصمم بالكامل للسوق العربي. يرد بالعربية الفصحى والعامية المصرية والخليجية حسب الإعدادات.
                </p>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30">
                <h3 className="mb-3 text-[16px] font-bold text-heading">هل يمكن استخدامه بدون خبرة تقنية؟</h3>
                <p className="text-[14px] leading-relaxed text-muted-foreground">
                  بالتأكيد. واجهة المستخدم مبنية بأسلوب لا يحتاج لأي خلفية تقنية. معظم الإعدادات تتم بضغطة زر واحدة.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Artificial Intelligence */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-border"></div>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-[13px] font-bold text-primary">
                الذكاء الاصطناعي
              </span>
              <div className="h-px flex-1 bg-border"></div>
            </div>
            
            <div className="space-y-4">
              <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30">
                <h3 className="mb-3 text-[16px] font-bold text-heading">كيف يتعلم AI عن منتجاتي؟</h3>
                <p className="text-[14px] leading-relaxed text-muted-foreground">
                  تقوم بإدخال وصف منتجاتك وخدماتك في قسم &apos;معرفة AI&apos;. النظام يتعلم منها ويستخدمها في محادثاته مع عملائك.
                </p>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30">
                <h3 className="mb-3 text-[16px] font-bold text-heading">هل يمكن لـ AI أن يُكمل الصفقة بالكامل؟</h3>
                <p className="text-[14px] leading-relaxed text-muted-foreground">
                  نعم، يمكن إعداده لإرسال روابط دفع، تأكيد الطلبات، وإرسال الفواتير تلقائياً — كل ذلك بدون تدخل بشري.
                </p>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30">
                <h3 className="mb-3 text-[16px] font-bold text-heading">ماذا يحدث إذا لم يعرف AI الإجابة؟</h3>
                <p className="text-[14px] leading-relaxed text-muted-foreground">
                  يُصعّد المحادثة تلقائياً لأحد موظفي فريقك مع ملخص كامل للسياق حتى لا يضطر العميل لتكرار نفسه.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Pricing & Payments */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-border"></div>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-[13px] font-bold text-primary">
                الأسعار والدفع
              </span>
              <div className="h-px flex-1 bg-border"></div>
            </div>
            
            <div className="space-y-4">
              <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30">
                <h3 className="mb-3 text-[16px] font-bold text-heading">هل يوجد عقد ملزم؟</h3>
                <p className="text-[14px] leading-relaxed text-muted-foreground">
                  لا. جميع الخطط شهرية أو سنوية وقابلة للإلغاء في أي وقت بدون غرامات أو شروط.
                </p>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30">
                <h3 className="mb-3 text-[16px] font-bold text-heading">هل يوجد خصم للاشتراك السنوي؟</h3>
                <p className="text-[14px] leading-relaxed text-muted-foreground">
                  نعم، الاشتراك السنوي يوفر 20% مقارنة بالاشتراك الشهري.
                </p>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30">
                <h3 className="mb-3 text-[16px] font-bold text-heading">ما وسائل الدفع المقبولة؟</h3>
                <p className="text-[14px] leading-relaxed text-muted-foreground">
                  نقبل Visa، Mastercard، التحويل البنكي، فودافون كاش، وإنستاباي.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Technical Support */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-border"></div>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-[13px] font-bold text-primary">
                الدعم الفني
              </span>
              <div className="h-px flex-1 bg-border"></div>
            </div>
            
            <div className="space-y-4">
              <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30">
                <h3 className="mb-3 text-[16px] font-bold text-heading">كيف أتواصل مع فريق الدعم؟</h3>
                <p className="text-[14px] leading-relaxed text-muted-foreground">
                  يمكنك التواصل عبر الدردشة الحية داخل المنصة، البريد الإلكتروني، أو WhatsApp للدعم الفوري.
                </p>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30">
                <h3 className="mb-3 text-[16px] font-bold text-heading">هل الدعم الفني متاح بالعربية؟</h3>
                <p className="text-[14px] leading-relaxed text-muted-foreground">
                  نعم، فريق الدعم يعمل باللغة العربية بشكل حصري ومتاح من 9 صباحاً حتى 12 منتصف الليل.
                </p>
              </div>
            </div>
          </section>

        </div>

        {/* Support CTA Box */}
        <div className="mt-12 rounded-3xl border border-border bg-card p-8 text-center shadow-card">
          <h3 className="mb-2 text-[20px] font-bold text-heading">لم تجد إجابتك؟</h3>
          <p className="mb-6 text-[14px] text-muted-foreground">فريق الدعم الفني مستعد لمساعدتك في أي استفسار.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link 
              href="/contact" 
              className="flex items-center gap-2 rounded-2xl border border-border bg-muted/30 px-6 py-3.5 text-[14px] font-medium text-foreground transition-all hover:bg-muted"
            >
              <LuMessageSquare className="h-4 w-4 text-primary" />
              تواصل معنا
            </Link>
            <a 
              href="mailto:support@salesawy.com" 
              className="flex items-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-[14px] font-bold text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
            >
              <LuMail className="h-4 w-4" />
              راسلنا على البريد
            </a>
          </div>
        </div>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/security"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              الأمان والخصوصية
            </div>
          </div>
        </Link>
        <div></div>
      </div>

    </div>
  );
}