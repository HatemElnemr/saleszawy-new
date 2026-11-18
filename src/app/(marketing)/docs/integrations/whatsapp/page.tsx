
import Link from "next/link";
import { 
  LuMessageCircle, 
  LuLink2, 
  LuShieldCheck, 
  LuChevronLeft, 
  LuChevronRight 
} from "react-icons/lu";

export default function WhatsAppDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-foreground" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <Link className="transition-colors hover:text-foreground" href="/docs/integrations">التكاملات</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-foreground/80 font-medium">WhatsApp Business</span>
      </nav>

      {/* Meta Info Bar */}
      <div className="mb-8 flex flex-wrap items-center gap-3 text-[12px]">
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          🕐 3 دقائق قراءة
        </span>
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground shadow-sm">
          📅 آخر تحديث: أبريل 2026
        </span>
      </div>

      <div className="prose-docs space-y-12">
        
        {/* Header Section */}
        <div className="mb-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-green-500/25 bg-green-500/10 text-green-400">
            <LuMessageCircle className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[36px] leading-tight font-extrabold text-heading md:text-[48px]">
            WhatsApp Business
          </h1>
          <p className="max-w-[600px] text-[17px] leading-[1.8] text-muted-foreground">
            إدارة مركزية لأرقام الواتساب وحماية تامة لبيانات العملاء.
          </p>
        </div>

        {/* Content Sections */}
        <section className="space-y-6 mb-12">
          
          {/* Card 1: Account Centralization */}
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                <LuLink2 className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-[20px] font-bold text-heading">مركزية الحسابات (WhatsBots)</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  دمج أرقام الواتساب عبر <strong className="text-foreground font-semibold">(WhatsBots)</strong> لإنشاء &quot;مركزية حسابات&quot;، حيث يتحكم الأدمن في الأرقام المتاحة لكل موظف ويوزع الصلاحيات بكفاءة.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Data Security */}
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-card transition-all hover:border-primary/30">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
                <LuShieldCheck className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-[20px] font-bold text-heading">أمان البيانات والمحادثات</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  لضمان أمان البيانات، إذا غادر موظف الشركة، يسحب الأدمن صلاحية رقمه فوراً، وتبقى جميع محادثات العملاء وتفاصيلهم محفوظة داخل النظام للرجوع إليها في أي وقت.
                </p>
              </div>
            </div>
          </div>

        </section>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/messaging/auto-reply"
        >
          <LuChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">السابق</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              الرد التلقائي
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all hover:border-primary/40 hover:bg-muted/50"
          href="/docs/integrations/slack"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              Slack
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}