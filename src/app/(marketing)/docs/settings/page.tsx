import React from "react";
import Link from "next/link";
import { 
  LuSettings, 
  LuUser, 
  LuPalette, 
  LuBuilding, 
  LuGlobe, 
  LuLock, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function SettingsDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">الإعدادات</span>
      </nav>

      {/* Meta Info Bar */}
      <div className="mb-8 flex flex-wrap items-center gap-3 text-[12px]">
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          🕐 5 دقائق قراءة
        </span>
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          📅 آخر تحديث: أبريل 2026
        </span>
      </div>

      <div className="prose-docs space-y-12">
        
        {/* Header Section */}
        <div className="mb-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-muted/40 text-muted-foreground">
            <LuSettings className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-heading md:text-[48px]">
            الإعدادات
          </h1>
          <p className="max-w-[650px] text-[17px] leading-[1.8] text-muted-foreground">
            تحكم في كل تفصيلة. خصص المنصة لتناسب هوية شركتك وطريقة عمل فريقك.
          </p>
        </div>

        {/* Section 1: Profile Settings */}
        <section className="space-y-6 mb-12">
          <h2 className="text-[22px] font-bold text-heading">إعدادات الملف الشخصي</h2>
          <div className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-6 md:flex-row shadow-card transition-all hover:border-primary/30 spotlight">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-border bg-muted/40 text-muted-foreground">
              <LuUser className="h-10 w-10" />
            </div>
            <div className="flex-1 space-y-4">
              <p className="text-[14px] leading-relaxed text-muted-foreground">
                يمكنك تعديل معلوماتك الشخصية التي تظهر لزملائك في الفريق.
              </p>
              <ul className="grid grid-cols-1 gap-3 text-[13px] text-foreground/80 sm:grid-cols-2 font-medium">
                <li className="flex items-center gap-2">✓ الاسم ورئيس الفريق.</li>
                <li className="flex items-center gap-2">✓ صورة الملف الشخصي.</li>
                <li className="flex items-center gap-2">✓ المسمى الوظيفي.</li>
                <li className="flex items-center gap-2">✓ البريد الإلكتروني وكلمة المرور.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 2: Branding */}
        <section className="space-y-6 mb-12">
          <h2 className="text-[22px] font-bold text-heading">هوية الشركة Branding</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/30 spotlight">
              <div className="mb-3 text-primary">
                <LuPalette className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-bold text-heading">الألوان والثيم</h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed">
                تعديل الألوان الرئيسية للوحة التحكم لتتوافق مع العلامة التجارية لشركتك.
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/30 spotlight">
              <div className="mb-3 text-blue-400">
                <LuBuilding className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-bold text-heading">معلومات الشركة</h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed">
                تحديث اسم الشركة، اللوجو، والموقع الإلكتروني الذي تظهر في الفواتير والتقارير.
              </p>
            </div>

          </div>
        </section>

        {/* Section 3: System Preferences */}
        <section className="space-y-6 mb-10">
          <h2 className="text-[22px] font-bold text-heading">تفضيلات النظام</h2>
          <div className="space-y-4">
            
            <div className="flex items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/30 spotlight">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-muted/40 text-muted-foreground">
                <LuGlobe className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-heading">اللغة والمنطقة الزمنية</h3>
                <p className="text-[13px] text-muted-foreground">تحديد لغة الواجهة (عربي/إنجليزي) وتعديل الوقت حسب منطقتك.</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/30 spotlight">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-muted/40 text-muted-foreground">
                <LuLock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-heading">صلاحيات الفريق</h3>
                <p className="text-[13px] text-muted-foreground">تحديد من يمكنه الوصول للأقسام المختلفة (مدير، موظف مبيعات، متابع).</p>
              </div>
            </div>

          </div>
        </section>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/pricing"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              خطط الأسعار
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/security"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              الأمان والخصوصية
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}