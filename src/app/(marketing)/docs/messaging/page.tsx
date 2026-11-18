import React from "react";
import Link from "next/link";
import { 
  LuMessageSquare, 
  LuZap, 
  LuClock, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function MessagingDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">المحادثات والرسائل</span>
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
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
            <LuMessageSquare className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-heading md:text-[48px]">
            المحادثات والرسائل
          </h1>
          <p className="max-w-[650px] text-[17px] leading-[1.8] text-muted-foreground">
            مركز تحكم موحد لجميع محادثاتك عبر مختلف القنوات، مع دعم كامل للذكاء الاصطناعي والقوالب الجاهزة.
          </p>
        </div>

        {/* Section 1: Unified Inbox */}
        <section className="space-y-6 mb-12">
          <h2 className="text-[22px] font-bold text-heading">صندوق الوارد الموحد Unified Inbox</h2>
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card space-y-6">
            <p className="text-[15px] leading-[1.9] text-muted-foreground">
              تتيح لك منصة سيلزاوي استقبال الرسائل من <strong className="text-heading font-bold">WhatsApp, Facebook Messenger, Instagram</strong> وغيرها في مكان واحد. لا داعي للتنقل بين التطبيقات؛ كل شيء هنا.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-border bg-muted/30 p-4">
                <div className="mb-2 font-bold text-primary">حالة المحادثة</div>
                <div className="text-[13px] text-muted-foreground">تصنيف المحادثات إلى (نشطة، معلقة، مغلقة) لسهولة المتابعة.</div>
              </div>
              <div className="rounded-2xl border border-border bg-muted/30 p-4">
                <div className="mb-2 font-bold text-primary">إسناد الفريق</div>
                <div className="text-[13px] text-muted-foreground">تحويل المحادثات تلقائياً أو يدوياً للموظف المختص.</div>
              </div>
              <div className="rounded-2xl border border-border bg-muted/30 p-4">
                <div className="mb-2 font-bold text-primary">ملاحظات داخلية</div>
                <div className="text-[13px] text-muted-foreground">إضافة ملاحظات يراها فريق العمل فقط ولا يراها العميل.</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Quick Replies */}
        <section className="space-y-6 mb-12">
          <h2 className="text-[22px] font-bold text-heading">القوالب الجاهزة Quick Replies</h2>
          <div className="space-y-4">
            <p className="text-[15px] text-muted-foreground">وفر وقتك واستخدم القوالب للرد على الأسئلة المتكررة بضغطة زر.</p>
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
              <div className="border-b border-border bg-muted/40 px-5 py-3 text-[12px] text-muted-foreground">
                مثال على قالب &quot;الترحيب&quot;
              </div>
              <div className="p-6 font-mono text-[14px] text-green-400">
                أهلاً بك يا &#123;customer_name&#125; في سيلزاوي! 👋 نحن سعداء جداً بتواصلك. كيف يمكننا مساعدتك بخصوص &#123;service_interest&#125; اليوم؟
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: AI Auto-Reply */}
        <section className="space-y-6 mb-10">
          <h2 className="text-[22px] font-bold text-heading">الرد التلقائي المدعوم بـ AI</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            
            <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30 spotlight">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400 mb-4">
                <LuZap className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-[18px] font-bold text-heading">الردود الفورية</h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                تفعيل الردود التلقائية لرسائل الترحيب أو خارج أوقات العمل لضمان بقاء العميل متصلاً.
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30 spotlight">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 mb-4">
                <LuClock className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-[18px] font-bold text-heading">متابعات ذكية</h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                يقوم الذكاء الاصطناعي بإرسال رسائل متابعة إذا لم يقم العميل بالرد خلال فترة زمنية محددة.
              </p>
            </div>

          </div>
        </section>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/crm"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              إدارة العملاء CRM
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/analytics"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              التقارير والتحليلات
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}