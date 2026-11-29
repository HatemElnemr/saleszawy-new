import type { Metadata } from "next";
import { Suspense } from "react";
import { LuRocket, LuSparkles } from "react-icons/lu";
import { RegisterForm } from "@/features/auth/components/RegisterForm.client";

export const metadata: Metadata = {
  title: "إنشاء مساحة عمل جديدة | تجربة مجانية 3 أيام - سيلزواي",
  description:
    "ابدأ مساحة عمل شركتك الخاصة على سيلزواي. نظام CRM سحابي متكامل يجمع صائد العملاء B2B وروبوت واتساب ذكي وحماية ضد الحظر.",
  robots: {
    index: false,
    follow: true,
  },
};

export interface RegisterPageProps {
  searchParams: Promise<{ plan?: string }>;
}

async function RegisterFormContainer({ searchParams }: RegisterPageProps) {
  const resolved = await searchParams;
  return <RegisterForm initialPlan={resolved.plan || "1"} />;
}

export default function RegisterPage({ searchParams }: RegisterPageProps) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* RIGHT COLUMN (Left in RTL): Brand Value, Trust & Social Proof */}
        <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold w-fit">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
            <span>انضم لأكثر من 1,200 شركة ومؤسسة رائدة</span>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-heading leading-tight mb-3">
              ابدأ مساحة عمل شركتك، ودع{" "}
              <span className="text-gradient-brand">الذكاء الاصطناعي</span> يضاعف مبيعاتك.
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              احصل فوراً على نظام CRM سحابي متكامل يجمع صائد العملاء B2B، روبوت واتساب ذكي
              يفاوض ويغلق الصفقات، ونظام حماية ضد الحظر مصمم للسوق العربي.
            </p>
          </div>

          {/* Feature Showcase Cards */}
          <div className="grid grid-cols-1 gap-3.5 pt-2">
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-all shrink-0">
                <LuRocket className="text-base" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-heading mb-0.5">
                  صياد العملاء الذكي (B2B Lead Scraper)
                </h3>
                <p className="text-xs text-muted-foreground leading-normal">
                  استخرج آلاف الشركات وأرقام أصحاب القرار المهتمين بنشاطك بنقرة زر واحدة.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-card border border-border hover:border-teal-500/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 group-hover:scale-110 transition-all shrink-0">
                <LuSparkles className="text-base" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-heading mb-0.5">
                  فولو أب ومفاوض آلي (AI WhatsApp)
                </h3>
                <p className="text-xs text-muted-foreground leading-normal">
                  ذكاء اصطناعي يقرأ المحادثات، يتابع العملاء كل 24 ساعة بلهجة مقنعة ويقفل
                  الصفقات.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-card border border-primary/20 relative overflow-hidden">
            <p className="text-xs sm:text-sm text-muted-foreground italic leading-relaxed mb-3">
              &quot;سيلزواي غير طريقة شغلنا تماماً! الفولو أب الآلي كل 24 ساعة رجع لينا صفقات
              كانت ضايعة ونظام الحظر أنقذ أرقامنا.&quot;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-brand flex items-center justify-center font-bold text-primary-foreground text-xs">
                م
              </div>
              <div>
                <div className="text-xs font-bold text-heading">م. أحمد الشريف</div>
                <div className="text-[11px] text-muted-foreground">
                  مؤسس شركة تسويق وتطوير عقاري
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* LEFT COLUMN (Right in RTL): Registration Form Card wrapped in Suspense */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <Suspense fallback={<div className="h-125 rounded-3xl bg-card/60 animate-pulse border border-border" />}>
            <RegisterFormContainer searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
