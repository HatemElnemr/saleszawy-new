import React from "react";
import Link from "next/link";
import { 
  LuBell, 
  LuBellRing, 
  LuSmartphone, 
  LuMail, 
  LuSlack, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function NotificationsDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">الإشعارات</span>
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
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-500">
            <LuBell className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-heading md:text-[48px]">
            الإشعارات
          </h1>
          <p className="max-w-[650px] text-[17px] leading-[1.8] text-muted-foreground">
            ابقَ على اطلاع دائم بكل حركة مهمة. نظام إشعارات ذكي يخبرك بما يحدث في اللحظة التي يحدث فيها.
          </p>
        </div>

        {/* When Notifications Arrive Section */}
        <section className="space-y-6 mb-12">
          <h2 className="mb-6 text-[22px] font-bold text-heading">متى تصلك الإشعارات؟</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            
            {/* Item 1 */}
            <div className="flex items-start gap-4 rounded-3xl border border-border bg-card p-5 shadow-card transition-all hover:border-red-500/30 spotlight">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
                <LuBellRing className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[15px] font-bold text-heading">عميل جديد</h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed">بمجرد أن يبدأ عميل جديد محادثة أو يسجل بياناته.</p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex items-start gap-4 rounded-3xl border border-border bg-card p-5 shadow-card transition-all hover:border-red-500/30 spotlight">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
                <LuBellRing className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[15px] font-bold text-heading">تحديث صفقة</h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed">عندما تنتقل صفقة من مرحلة إلى أخرى في القمع البيعي.</p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex items-start gap-4 rounded-3xl border border-border bg-card p-5 shadow-card transition-all hover:border-red-500/30 spotlight">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
                <LuBellRing className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[15px] font-bold text-heading">إشارة (Mention)</h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed">عندما يقوم زميل في الفريق بالإشارة إليك في ملاحظة داخلية.</p>
              </div>
            </div>

            {/* Item 4 */}
            <div className="flex items-start gap-4 rounded-3xl border border-border bg-card p-5 shadow-card transition-all hover:border-red-500/30 spotlight">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
                <LuBellRing className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[15px] font-bold text-heading">أعطال تقنية</h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed">تنبيهات فورية في حال وجود مشكلة في ربط قنوات التواصل.</p>
              </div>
            </div>

          </div>
        </section>

        {/* Notification Channels Section */}
        <section className="space-y-6 mb-12">
          <h2 className="mb-6 text-[22px] font-bold text-heading">قنوات استلام الإشعارات</h2>
          <p className="mb-6 text-[15px] text-muted-foreground">يمكنك تخصيص مكان وكيفية استلامك لكل نوع من الإشعارات.</p>
          <div className="space-y-4">
            
            <div className="flex items-center gap-5 rounded-3xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/30 spotlight">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                <LuSmartphone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-[16px] font-bold text-heading">إشعارات المتصفح والويب</h3>
                <p className="text-[13px] text-muted-foreground">تنبيهات فورية تظهر على سطح المكتب أثناء عملك.</p>
              </div>
            </div>

            <div className="flex items-center gap-5 rounded-3xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/30 spotlight">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
                <LuMail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-[16px] font-bold text-heading">البريد الإلكتروني</h3>
                <p className="text-[13px] text-muted-foreground">ملخصات دورية أو تنبيهات فورية تصل لصندوق بريدك.</p>
              </div>
            </div>

            <div className="flex items-center gap-5 rounded-3xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/30 spotlight">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
                <LuSlack className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-[16px] font-bold text-heading">Slack / Discord</h3>
                <p className="text-[13px] text-muted-foreground">ربط الإشعارات بقنوات الفريق في تطبيقات التواصل.</p>
              </div>
            </div>

          </div>
        </section>

        {/* Customization Settings Section */}
        <section className="space-y-6 mb-10">
          <h2 className="mb-5 text-[22px] font-bold text-heading">تخصيص الإعدادات</h2>
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 text-[15px] leading-[1.9] text-muted-foreground shadow-card">
            <p>
              يمكن لكل مستخدم تخصيص إعدادات الإشعارات الخاصة به من خلال <strong className="text-heading font-bold">الملف الشخصي → الإشعارات</strong>. يمكنك إيقاف الإشعارات مؤقتاً خلال (أوقات النوم) أو تحديد أنواع معينة فقط لتصلك عبر الهاتف.
            </p>
          </div>
        </section>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/analytics"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              التقارير والتحليلات
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/pricing"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              خطط الأسعار
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}