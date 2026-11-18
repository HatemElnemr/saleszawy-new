import React from "react";
import Link from "next/link";
import { 
  LuBookOpen, 
  LuBot, 
  LuUsers, 
  LuTrendingUp, 
  LuChevronLeft, 
  LuZap 
} from "react-icons/lu";

export default function IntroductionPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20 animate-in fade-in duration-500">
      
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-heading" href="/docs">التوثيق</Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-heading font-medium">مقدمة عن سيلزاوي</span>
      </nav>

      {/* Meta Info Bar */}
      <div className="mb-8 flex flex-wrap items-center gap-3 text-[12px]">
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground">
          🕐 7 دقائق قراءة
        </span>
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground">
          📅 آخر تحديث: أبريل 2026
        </span>
      </div>

      <div className="space-y-12">
        
        {/* Header Section */}
        <div className="mb-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
            <LuBookOpen className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[32px] sm:text-[36px] md:text-[48px] leading-tight font-black text-heading">
            مقدمة عن سيلزاوي
          </h1>
          <p className="max-w-[700px] text-[15px] sm:text-[17px] leading-[1.8] text-muted-foreground">
            سيلزاوي هو منصة متكاملة للمبيعات تعتمد على الذكاء الاصطناعي، صُممت خصيصاً لمساعدة الشركات والأفراد في تحقيق أهدافهم البيعية بكفاءة أعلى وجهد أقل.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { value: "+500", label: "عميل نشط" },
            { value: "98%", label: "دقة AI" },
            { value: "70%", label: "توفير في الوقت" },
            { value: "24/7", label: "دعم فني" },
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl border border-border bg-card p-5 text-center hover:border-primary/30 transition-all">
              <div className="mb-1 text-[28px] sm:text-[32px] font-black text-primary">{stat.value}</div>
              <div className="text-[12px] sm:text-[13px] text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Section 01: What is Saleszawy */}
        <section className="space-y-4">
          <h2 className="flex items-center gap-3 text-[20px] sm:text-[24px] font-bold text-heading">
            <span className="text-primary font-mono">01.</span> ما هو سيلزاوي؟
          </h2>
          <div className="rounded-2xl border border-border bg-card p-6 text-[14px] sm:text-[15px] leading-[1.9] text-muted-foreground space-y-4">
            <p>
              <strong className="text-heading font-bold">سيلزاوي</strong> هو نظام متكامل يجمع بين إدارة علاقات العملاء <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-xs text-primary border border-border">CRM</span> وقدرات الذكاء الاصطناعي لأتمتة عمليات المبيعات بالكامل. يمكن للنظام التحدث مع العملاء، تحليل اهتماماتهم، واقتراح العروض المناسبة — كل ذلك دون تدخل بشري مستمر.
            </p>
            <p>
              النظام مصمم للسوق العربي بالكامل، يدعم اللغة العربية بطلاقة، ويتوافق مع طبيعة وأسلوب العمل في المنطقة.
            </p>
          </div>
        </section>

        {/* Section 02: Why Saleszawy */}
        <section className="space-y-4">
          <h2 className="flex items-center gap-3 text-[20px] sm:text-[24px] font-bold text-heading">
            <span className="text-primary font-mono">02.</span> لماذا سيلزاوي؟
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-5">
              <div className="mb-3 text-purple-400">
                <LuBot className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-[15px] font-bold text-heading">ذكاء اصطناعي متقدم</h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                بائع AI يعمل 24/7 ويتعلم من كل محادثة لتحسين أدائه باستمرار.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5">
              <div className="mb-3 text-blue-400">
                <LuUsers className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-[15px] font-bold text-heading">إدارة علاقات شاملة</h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                سجل كامل لكل عميل: تاريخ التواصل، الصفقات، الملاحظات، والمزيد.
              </p>
            </div>

            <div className="rounded-2xl border border-green-500/20 bg-green-500/5 p-5">
              <div className="mb-3 text-green-400">
                <LuTrendingUp className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-[15px] font-bold text-heading">نتائج قابلة للقياس</h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                تقارير تفصيلية يومية وشهرية تُظهر أداء مبيعاتك بدقة كاملة.
              </p>
            </div>
          </div>
        </section>

        {/* Section 03: How it Works */}
        <section className="space-y-4">
          <h2 className="flex items-center gap-3 text-[20px] sm:text-[24px] font-bold text-heading">
            <span className="text-primary font-mono">03.</span> كيف يعمل النظام؟
          </h2>
          <div className="space-y-3">
            {[
              { step: "01", title: "ربط قنوات التواصل", desc: "اربط WhatsApp أو البريد الإلكتروني أو أي قناة أخرى في دقائق." },
              { step: "02", title: "يتولى AI المحادثات", desc: "البائع الذكي يرد على العملاء فوراً ويؤهلهم تلقائياً." },
              { step: "03", title: "تتابع لوحة التحكم", desc: "راقب كل صفقة وعميل من لوحة تحكم موحدة وذكية." },
              { step: "04", title: "تحليل وتحسين مستمر", desc: "يتعلم النظام من كل محادثة ويقترح تحسينات دورية." },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-5 rounded-2xl border border-border bg-card p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 font-mono text-sm font-bold text-primary">
                  {item.step}
                </div>
                <div>
                  <h4 className="mb-1 text-[15px] font-bold text-heading">{item.title}</h4>
                  <p className="text-[13px] leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 04: Target Audience */}
        <section className="space-y-4">
          <h2 className="flex items-center gap-3 text-[20px] sm:text-[24px] font-bold text-heading">
            <span className="text-primary font-mono">04.</span> لمن سيلزاوي؟
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              "المتاجر الإلكترونية", "شركات SaaS", "المطاعم والكافيهات", "رجال الأعمال",
              "الفريلانسرز", "وكالات التسويق", "شركات العقارات", "التجزئة"
            ].map((target, idx) => (
              <div key={idx} className="flex items-center justify-center rounded-xl border border-border bg-card px-4 py-3 text-center text-[13px] font-medium text-muted-foreground hover:text-heading hover:border-primary/30 transition-all">
                {target}
              </div>
            ))}
          </div>
        </section>

        {/* Ready to Start Callout Box */}
        <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 to-transparent p-8">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(182,255,92,0.1),transparent_60%)]"></div>
          <div className="relative z-10">
            <LuZap className="mb-3 h-8 w-8 text-primary" />
            <h3 className="mb-2 text-[22px] font-bold text-heading">جاهز للبدء؟</h3>
            <p className="mb-5 text-[14px] text-muted-foreground">اقرأ دليل البدء السريع وابدأ تجربتك في أقل من 5 دقائق.</p>
            <Link
              href="/docs/quickstart"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-[14px] font-black text-primary-foreground shadow-glow-primary transition-all hover:opacity-90"
            >
              <span>البدء السريع</span>
              <LuChevronLeft className="rtl:rotate-180" />
            </Link>
          </div>
        </div>

      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <div></div>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left transition-all hover:border-primary/40 hover:bg-card/80"
          href="/docs/quickstart"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">التالي</div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              البدء السريع
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>

    </div>
  );
}