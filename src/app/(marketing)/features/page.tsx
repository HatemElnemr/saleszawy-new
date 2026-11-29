import type { Metadata } from "next";
import { HiBolt } from "react-icons/hi2";
import { FeatureTabs } from "@/features/features/components/FeatureTabs.client";

export const metadata: Metadata = {
  title: "مميزات منصة سيلزواي | أدوات متكاملة لنمو المبيعات",
  description:
    "اكتشف أدوات سيلزواي لإدارة واتساب والمبيعات، مساعد Soli AI، السنترال السحابي، وإدارة العملاء المحتملين.",
  alternates: {
    canonical: "/features",
  },
};

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="mx-auto mb-10 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary-soft px-4 py-1.5 text-sm font-bold text-primary">
          <HiBolt className="h-4 w-4" />
          <span>إمكانيات منظومة سيلزواي</span>
        </div>
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-heading sm:text-5xl">
          كل ما تحتاجه لمضاعفة مبيعاتك في{" "}
          <span className="text-gradient-brand">منصة واحدة</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
          ودّع تشتت التطبيقات المنفصلة. امنح فريق مبيعاتك الأدوات الفائقة لإدارة العملاء، الرد الآلي،
          وتحويل المحادثات إلى أرباح حقيقية.
        </p>
      </div>
      <FeatureTabs />
    </div>
  );
}
