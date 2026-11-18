import React from "react";
import Link from "next/link";
import { 
  LuUsers, 
  LuDatabase, 
  LuGitBranch, 
  LuTag, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function CrmDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">إدارة العملاء CRM</span>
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
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
            <LuUsers className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-heading md:text-[48px]">
            إدارة العملاء CRM
          </h1>
          <p className="max-w-[650px] text-[17px] leading-[1.8] text-muted-foreground">
            نظام متكامل لتتبع كل عميل من أول تواصل حتى إغلاق الصفقة وما بعدها.
          </p>
        </div>

        {/* Section 1: Complete Customer Profile */}
        <section className="space-y-5">
          <h2 className="text-[22px] font-bold text-heading">ملف العميل الكامل</h2>
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
            
            {/* Header info */}
            <div className="flex items-center justify-between border-b border-border bg-muted/30 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 text-[15px] font-bold text-heading">
                  أ
                </div>
                <div>
                  <div className="text-[14px] font-bold text-heading">أحمد محمد</div>
                  <div className="text-[12px] text-muted-foreground">ahmed@example.com</div>
                </div>
              </div>
              <span className="rounded-full bg-green-500/15 px-3 py-1 text-[11px] font-bold text-green-400">
                عميل محتمل
              </span>
            </div>

            {/* Grid metrics */}
            <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
              <div className="bg-card p-4">
                <div className="mb-1 text-[11px] text-muted-foreground">قيمة الصفقة</div>
                <div className="text-[15px] font-bold text-heading">5,000 ج.م</div>
              </div>
              <div className="bg-card p-4">
                <div className="mb-1 text-[11px] text-muted-foreground">عدد الرسائل</div>
                <div className="text-[15px] font-bold text-heading">23</div>
              </div>
              <div className="bg-card p-4">
                <div className="mb-1 text-[11px] text-muted-foreground">مرحلة القمع</div>
                <div className="text-[15px] font-bold text-heading">اهتمام</div>
              </div>
              <div className="bg-card p-4">
                <div className="mb-1 text-[11px] text-muted-foreground">تاريخ الاتصال</div>
                <div className="text-[15px] font-bold text-heading">اليوم</div>
              </div>
            </div>

            {/* Note box */}
            <div className="p-6">
              <div className="mb-3 text-[12px] text-muted-foreground">آخر ملاحظة</div>
              <div className="rounded-xl border border-border bg-muted/30 p-4 text-[13px] leading-relaxed text-muted-foreground">
                العميل مهتم بالخطة الاحترافية، طلب مقارنة أسعار مع المنافسين. يُنصح بالمتابعة غداً.
              </div>
            </div>

          </div>
        </section>

        {/* Section 2: Pipeline */}
        <section className="space-y-5">
          <h2 className="text-[22px] font-bold text-heading">قمع المبيعات Pipeline</h2>
          <div className="flex gap-3 overflow-x-auto pb-3">
            <div className="min-w-[130px] rounded-2xl border border-gray-500/20 bg-gray-500/5 p-4 text-center text-gray-400">
              <div className="mb-1 text-[28px] font-extrabold">12</div>
              <div className="text-[12px] font-medium opacity-70">جديد</div>
            </div>
            <div className="min-w-[130px] rounded-2xl border border-blue-500/20 bg-blue-500/5 p-4 text-center text-blue-400">
              <div className="mb-1 text-[28px] font-extrabold">8</div>
              <div className="text-[12px] font-medium opacity-70">تواصل</div>
            </div>
            <div className="min-w-[130px] rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-4 text-center text-yellow-400">
              <div className="mb-1 text-[28px] font-extrabold">5</div>
              <div className="text-[12px] font-medium opacity-70">مهتم</div>
            </div>
            <div className="min-w-[130px] rounded-2xl border border-orange-500/20 bg-orange-500/5 p-4 text-center text-orange-400">
              <div className="mb-1 text-[28px] font-extrabold">3</div>
              <div className="text-[12px] font-medium opacity-70">عرض سعر</div>
            </div>
            <div className="min-w-[130px] rounded-2xl border border-green-500/20 bg-green-500/5 p-4 text-center text-green-400">
              <div className="mb-1 text-[28px] font-extrabold">7</div>
              <div className="text-[12px] font-medium opacity-70">مغلق</div>
            </div>
          </div>
        </section>

        {/* Section 3: Audience Segmentation */}
        <section className="space-y-5">
          <h2 className="text-[22px] font-bold text-heading">تقسيم الجمهور</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/30">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <LuDatabase className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-[15px] font-bold text-heading">حسب البيانات</h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">صنّف بناءً على الاسم، الموقع، حجم الشركة أو أي حقل مخصص.</p>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/30">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                <LuGitBranch className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-[15px] font-bold text-heading">حسب السلوك</h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">من فتح رسائلك، من زار موقعك، من طلب عروضاً من قبل.</p>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/30">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10 text-green-400">
                <LuTag className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-[15px] font-bold text-heading">بالعلامات Tags</h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">أضف علامات مخصصة مثل VIP، متجر، مطعم وغيرها.</p>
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
          href="/docs/messaging"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              المحادثات والرسائل
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}