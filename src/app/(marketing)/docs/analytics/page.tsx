import React from "react";
import Link from "next/link";
import { 
  LuChartColumn, 
  LuTrendingUp, 
  LuChartPie, 
  LuFileText, 
  LuDownload, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function AnalyticsDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">التقارير والتحليلات</span>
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
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-400">
            <LuChartColumn className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-heading md:text-[48px]">
            التقارير والتحليلات
          </h1>
          <p className="max-w-[650px] text-[17px] leading-[1.8] text-muted-foreground">
            حول بياناتك إلى قرارات ذكية. تتبع أداء فريق مبيعاتك، ونمو أرباحك، وكفاءة الذكاء الاصطناعي بدقة متناهية.
          </p>
        </div>

        {/* Real-time Dashboard Section */}
        <section className="space-y-6 mb-12">
          <h2 className="mb-5 text-[22px] font-bold text-heading">لوحة التحكم الفورية Real-time Dashboard</h2>
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30 spotlight">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 items-center">
              <div className="space-y-4">
                <p className="text-[15px] leading-[1.9] text-muted-foreground">
                  تعرض لوحة القيادة مؤشرات الأداء الرئيسية (KPIs) بشكل فوري، مما يسمح لك بمراقبة العمليات لحظة بلحظة.
                </p>
                <ul className="space-y-3 text-[14px] text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <LuTrendingUp className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>إجمالي المبيعات المحققة.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <LuTrendingUp className="h-4 w-4 text-blue-400 shrink-0" />
                    <span>عدد المحادثات النشطة حالياً.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <LuTrendingUp className="h-4 w-4 text-purple-400 shrink-0" />
                    <span>معدل تحويل العملاء (Conversion Rate).</span>
                  </li>
                </ul>
              </div>
              <div className="relative flex h-full min-h-[200px] items-center justify-center rounded-2xl border border-border bg-muted/40 p-10">
                <LuChartPie className="h-20 w-20 text-muted-foreground/20" />
                <span className="absolute text-[13px] text-muted-foreground/50 font-medium">معاينة الرسم البياني</span>
              </div>
            </div>
          </div>
        </section>

        {/* AI Efficiency Reports Section */}
        <section className="space-y-6 mb-12">
          <h2 className="mb-5 text-[22px] font-bold text-heading">تقارير كفاءة الذكاء الاصطناعي</h2>
          <p className="mb-6 text-[15px] text-muted-foreground">
            يقوم سيلزاوي بتحليل أدائه الخاص ليقدم لك نظرة شاملة عن جودة الردود الآلية.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/30 spotlight">
              <h3 className="mb-2 text-[18px] font-bold text-heading">دقة الردود</h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed">
                نسبة رضا العميل عن إجابات البائع الذكي AI وكيفية تحسنها بمرور الوقت.
              </p>
            </div>
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/30 spotlight">
              <h3 className="mb-2 text-[18px] font-bold text-heading">تأهيل العملاء</h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed">
                عدد العملاء الذين قام AI بتصنيفهم كعملاء محتملين <strong className="text-heading font-bold">&quot;Leads&quot;</strong> بنجاح.
              </p>
            </div>
          </div>
        </section>

        {/* Export Reports Section */}
        <section className="space-y-6 mb-10">
          <h2 className="mb-5 text-[22px] font-bold text-heading">تصدير التقارير</h2>
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex flex-1 items-center justify-between rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-red-500/30 hover:bg-muted/50 cursor-pointer group">
              <div className="flex items-center gap-3">
                <LuFileText className="h-5 w-5 text-red-400" />
                <span className="font-medium text-heading">تصدير كـ PDF</span>
              </div>
              <LuDownload className="h-4 w-4 text-muted-foreground/40 transition-transform group-hover:translate-y-0.5" />
            </div>
            <div className="flex flex-1 items-center justify-between rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-emerald-500/30 hover:bg-muted/50 cursor-pointer group">
              <div className="flex items-center gap-3">
                <LuFileText className="h-5 w-5 text-emerald-400" />
                <span className="font-medium text-heading">تصدير كـ Excel/CSV</span>
              </div>
              <LuDownload className="h-4 w-4 text-muted-foreground/40 transition-transform group-hover:translate-y-0.5" />
            </div>
          </div>
        </section>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/messaging"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              المحادثات والرسائل
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/notifications"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              الإشعارات
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}