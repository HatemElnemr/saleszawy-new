import React from "react";
import Link from "next/link";
import { 
  LuPlug, 
  LuCircleCheck, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function IntegrationsDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">التكاملات</span>
      </nav>

      {/* Meta Info Bar */}
      <div className="mb-8 flex flex-wrap items-center gap-3 text-[12px]">
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          🕐 7 دقائق قراءة
        </span>
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          📅 آخر تحديث: أبريل 2026
        </span>
      </div>

      <div className="prose-docs space-y-12">
        
        {/* Header Section */}
        <div className="mb-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-400">
            <LuPlug className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-heading md:text-[48px]">
            التكاملات
          </h1>
          <p className="max-w-[650px] text-[17px] leading-[1.8] text-muted-foreground">
            اربط سيلزاوي مع أدواتك المفضلة — WhatsApp، البريد الإلكتروني، Slack، وغيرها — لتجربة عمل متكاملة بالكامل.
          </p>
        </div>

        {/* Integrations Cards List */}
        <div className="mb-12 space-y-6">
          
          {/* WhatsApp Business */}
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all hover:border-primary/30">
            <div className="flex items-center justify-between border-b border-border bg-muted/20 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">💬</span>
                <h3 className="text-[16px] font-bold text-heading">WhatsApp Business</h3>
              </div>
              <span className="rounded-full px-3 py-1 text-[11px] font-bold bg-green-500/15 text-green-400">متاح</span>
            </div>
            <div className="p-6">
              <p className="mb-5 text-[14px] leading-relaxed text-muted-foreground">
                ربط مباشر مع WhatsApp Business API لاستقبال وإرسال الرسائل من داخل سيلزاوي.
              </p>
              <div className="mb-3 text-[13px] font-bold tracking-wider text-muted-foreground/60 uppercase">خطوات الربط</div>
              <ol className="space-y-2.5">
                <li className="flex items-start gap-3 text-[13px] text-foreground/80">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>انتقل إلى الإعدادات → التكاملات</span>
                </li>
                <li className="flex items-start gap-3 text-[13px] text-foreground/80">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>انقر على WhatsApp Business</span>
                </li>
                <li className="flex items-start gap-3 text-[13px] text-foreground/80">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>أدخل رقم الهاتف ورمز التحقق</span>
                </li>
                <li className="flex items-start gap-3 text-[13px] text-foreground/80">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>اختبر الاتصال بإرسال رسالة تجريبية</span>
                </li>
              </ol>
            </div>
          </div>

          {/* Email SMTP */}
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all hover:border-primary/30">
            <div className="flex items-center justify-between border-b border-border bg-muted/20 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📧</span>
                <h3 className="text-[16px] font-bold text-heading">البريد الإلكتروني SMTP</h3>
              </div>
              <span className="rounded-full px-3 py-1 text-[11px] font-bold bg-green-500/15 text-green-400">متاح</span>
            </div>
            <div className="p-6">
              <p className="mb-5 text-[14px] leading-relaxed text-muted-foreground">
                اربط خادم البريد الإلكتروني الخاص بك لإرسال الرسائل التسويقية والإشعارات.
              </p>
              <div className="mb-3 text-[13px] font-bold tracking-wider text-muted-foreground/60 uppercase">خطوات الربط</div>
              <ol className="space-y-2.5">
                <li className="flex items-start gap-3 text-[13px] text-foreground/80">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>انتقل إلى الإعدادات → البريد الإلكتروني</span>
                </li>
                <li className="flex items-start gap-3 text-[13px] text-foreground/80">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>أدخل بيانات SMTP (Host, Port, User, Password)</span>
                </li>
                <li className="flex items-start gap-3 text-[13px] text-foreground/80">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>اختر بروتوكول التشفير (TLS/SSL)</span>
                </li>
                <li className="flex items-start gap-3 text-[13px] text-foreground/80">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>اختبر الاتصال</span>
                </li>
              </ol>
            </div>
          </div>

          {/* Zapier */}
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all hover:border-primary/30">
            <div className="flex items-center justify-between border-b border-border bg-muted/20 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">⚡</span>
                <h3 className="text-[16px] font-bold text-heading">Zapier</h3>
              </div>
              <span className="rounded-full px-3 py-1 text-[11px] font-bold bg-yellow-500/15 text-yellow-400">قريباً</span>
            </div>
            <div className="p-6">
              <p className="mb-5 text-[14px] leading-relaxed text-muted-foreground">
                اربط سيلزاوي مع أكثر من 5000 تطبيق عبر Zapier دون كتابة أي كود.
              </p>
              <div className="mt-4 rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-4 text-[13px] text-yellow-300/80">
                🔔 سيتم إطلاق هذا التكامل قريباً. يمكنك التسجيل للإشعار عند الإطلاق.
              </div>
            </div>
          </div>

          {/* Google Sheets */}
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all hover:border-primary/30">
            <div className="flex items-center justify-between border-b border-border bg-muted/20 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📊</span>
                <h3 className="text-[16px] font-bold text-heading">Google Sheets</h3>
              </div>
              <span className="rounded-full px-3 py-1 text-[11px] font-bold bg-yellow-500/15 text-yellow-400">قريباً</span>
            </div>
            <div className="p-6">
              <p className="mb-5 text-[14px] leading-relaxed text-muted-foreground">
                صدّر بيانات عملائك وتقاريرك مباشرة إلى Google Sheets.
              </p>
              <div className="mt-4 rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-4 text-[13px] text-yellow-300/80">
                🔔 سيتم إطلاق هذا التكامل قريباً. يمكنك التسجيل للإشعار عند الإطلاق.
              </div>
            </div>
          </div>

          {/* Custom Webhook */}
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all hover:border-primary/30">
            <div className="flex items-center justify-between border-b border-border bg-muted/20 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🔌</span>
                <h3 className="text-[16px] font-bold text-heading">Webhook مخصص</h3>
              </div>
              <span className="rounded-full px-3 py-1 text-[11px] font-bold bg-green-500/15 text-green-400">متاح</span>
            </div>
            <div className="p-6">
              <p className="mb-5 text-[14px] leading-relaxed text-muted-foreground">
                أرسل أحداث سيلزاوي إلى أي URL خارجي بشكل تلقائي لبناء تكاملات مخصصة.
              </p>
              <div className="mb-3 text-[13px] font-bold tracking-wider text-muted-foreground/60 uppercase">خطوات الربط</div>
              <ol className="space-y-2.5">
                <li className="flex items-start gap-3 text-[13px] text-foreground/80">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>انتقل إلى الإعدادات → Webhooks</span>
                </li>
                <li className="flex items-start gap-3 text-[13px] text-foreground/80">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>انقر على &apos;إضافة Webhook&apos;</span>
                </li>
                <li className="flex items-start gap-3 text-[13px] text-foreground/80">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>أدخل عنوان URL المستهدف</span>
                </li>
                <li className="flex items-start gap-3 text-[13px] text-foreground/80">
                  <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>اختر الأحداث التي تريد استقبالها</span>
                </li>
              </ol>
            </div>
          </div>

        </div>

        {/* Webhook Payload Example */}
        <section className="space-y-4">
          <h2 className="text-[22px] font-bold text-heading">مثال على Webhook Payload</h2>
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
            <div className="border-b border-border bg-muted/30 px-6 py-3.5">
              <span className="font-mono text-[12px] text-muted-foreground">JSON — حدث صفقة جديدة</span>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-[1.9] text-foreground/80" dir="ltr">
{`{
  "event": "deal.created",
  "timestamp": "2026-04-12T10:30:00Z",
  "data": {
    "deal_id": "dl_9823741",
    "customer_name": "أحمد محمد",
    "amount": 2500,
    "currency": "EGP",
    "status": "active"
  }
}`}
            </pre>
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
          href="/docs/api"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              واجهة API
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}