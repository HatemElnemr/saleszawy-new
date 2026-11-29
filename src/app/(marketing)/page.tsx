import type { Metadata } from "next";
import { Hero } from "@/features/landing/components/Hero.client";
import { Logos } from "@/features/landing/components/LogosSection";
import { BeforeAfter } from "@/features/landing/components/BeforeAfter.client";
import { Features } from "@/features/landing/components/Features";
import { Capabilities } from "@/features/landing/components/Capabilities.client";
import { Pbx } from "@/features/landing/components/PbxSection";
import { Steps } from "@/features/landing/components/Steps.client";
// import { StatsBand } from "@/features/landing/components/StatsBandSection";
import { Comparison } from "@/features/landing/components/ComparisonSection";
import { Pricing } from "@/features/landing/components/PricingSection";
import { Integrations } from "@/features/landing/components/IntegrationsSection";
import { FaqSection } from "@/features/landing/components/FaqSection";
import { BlogPreviewSection } from "@/features/landing/components/BlogPreviewSection";
import { AboutSection } from "@/features/landing/components/AboutSection";
import { ContactSection } from "@/features/landing/components/ContactSection";
// import { FinalCta } from "@/features/landing/components/FinalCta.client";


const TITLE = "سيلزواي Saleszawy - نظام تشغيل المبيعات الأذكى للشركات";
const DESC =
  "سيلزواي: نظام تشغيل المبيعات المتكامل للشركات. إدارة العملاء المحتملين، أتمتة الواتساب، صائد الشركات B2B، مساعد Soli AI، غرف الصفقات الذكية، وحساب العمولات.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: TITLE,
    description: DESC,
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
  },
};

export default function Page() {
  return (
    <div className="relative">
      <main>
        <Hero />
        <BeforeAfter />
        <Comparison />
        <Features />
        <Capabilities />
        <Pbx />
        <Integrations />
        <Steps />
        {/*not needed right now but we left it just in case we needed it in the future*/}
        {/* <StatsBand /> */}
        <Logos />
        <BlogPreviewSection />
        <FaqSection />
        <AboutSection />
        <Pricing />
        <ContactSection />
        {/*not needed right now but we left it just in case we needed it in the future*/}
        {/* <FinalCta /> */}
      </main>
    </div>
  );
}
