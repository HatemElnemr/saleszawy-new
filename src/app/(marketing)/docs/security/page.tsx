import React from "react";
import Link from "next/link";
import { 
  LuShield, 
  LuLock, 
  LuDatabase, 
  LuKey, 
  LuEye, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function SecurityDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">الأمان والخصوصية</span>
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
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-green-500/25 bg-green-500/10 text-green-400">
            <LuShield className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-heading md:text-[48px]">
            الأمان والخصوصية
          </h1>
          <p className="max-w-[650px] text-[17px] leading-[1.8] text-muted-foreground">
            أمن بياناتك هو أولويتنا القصوى. صُممت منصة سيلزاوي بأعلى معايير الأمان العالمية لحمايتك وحماية عملائك.
          </p>
        </div>

        {/* Data Protection Section */}
        <section className="space-y-6 mb-12">
          <h2 className="text-[22px] font-bold text-heading">حماية البيانات</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            
            {/* Card 1: End-to-End Encryption */}
            <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <LuLock className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-[18px] font-bold text-heading">تشفير كامل End-to-End</h3>
              <p className="text-[14px] leading-relaxed text-muted-foreground">
                يتم تشفير جميع المحادثات والبيانات الحساسة أثناء النقل (In-transit) وأثناء التخزين (At-rest) باستخدام معايير AES-256.
              </p>
            </div>

            {/* Card 2: Daily Backup */}
            <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                <LuDatabase className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-[18px] font-bold text-heading">نسخ احتياطي يومي</h3>
              <p className="text-[14px] leading-relaxed text-muted-foreground">
                نقوم بعمل نسخ احتياطي تلقائي لجميع بياناتك لضمان عدم فقدان أي معلومة مهما حدث.
              </p>
            </div>

          </div>
        </section>

        {/* Access Control Section */}
        <section className="space-y-6 mb-12">
          <h2 className="text-[22px] font-bold text-heading">التحكم في الوصول</h2>
          <div className="space-y-4">
            
            {/* 2FA Item */}
            <div className="flex items-center gap-5 rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/30">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-muted/30 text-amber-400">
                <LuKey className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[16px] font-bold text-heading">المصادقة ثنائية العامل (2FA)</h3>
                <p className="text-[13px] text-muted-foreground">
                  إضافة طبقة حماية إضافية لحسابك تتطلب رمزاً يتم إرساله لهاتفك عند تسجيل الدخول.
                </p>
              </div>
            </div>

            {/* Audit Logs Item */}
            <div className="flex items-center gap-5 rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/30">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-muted/30 text-purple-400">
                <LuEye className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[16px] font-bold text-heading">سجل العمليات (Audit Logs)</h3>
                <p className="text-[13px] text-muted-foreground">
                  تتبع كل حركة قام بها أعضاء فريقك في المنصة للشفافية والأمان.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Privacy Policy Summary Section */}
        <section className="space-y-4 mb-10">
          <h2 className="text-[22px] font-bold text-heading">ملخص سياسة الخصوصية</h2>
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 text-[15px] leading-[1.9] text-muted-foreground shadow-card">
            <ul className="list-disc space-y-2 pr-6">
              <li>بياناتك ملك لك وحدك، لا نقوم ببيعها أو مشاركتها مع أي أطراف ثالثة.</li>
              <li>يستخدم الذكاء الاصطناعي بيانات المحادثات فقط لتحسين جودة الردود الخاصة لشركتك.</li>
              <li>للمستخدم الحق الكامل في طلب حذف جميع بياناته من خوادمنا في أي وقت.</li>
            </ul>
          </div>
        </section>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/settings"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              الإعدادات
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/faq"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              الأسئلة الشائعة
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}