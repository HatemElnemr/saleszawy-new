import type { Metadata } from "next";
import { Hero } from "@/features/landing/components/Hero.client";
import { Features } from "@/features/landing/components/Features";
import { Pbx } from "@/features/landing/components/PbxSection";
import { HomeDeferredSection } from "@/features/landing/components/HomeDeferredSections.client";
import { HomeBlockPrefetcher } from "@/features/landing/components/HomeBlockPrefetcher.client";
// import { StatsBand } from "@/features/landing/components/StatsBandSection";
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
        <HomeBlockPrefetcher />
        <Hero />
        <HomeDeferredSection section="beforeAfter" />
        <HomeDeferredSection section="comparison" />
        <Features />
        <HomeDeferredSection section="capabilities" />
        <Pbx />
        <HomeDeferredSection section="integrations" />
        <HomeDeferredSection section="steps" />
        {/*not needed right now but we left it just in case we needed it in the future*/}
        {/* <StatsBand /> */}
        <HomeDeferredSection section="logos" />
        <HomeDeferredSection section="blog" />
        <HomeDeferredSection section="faq" />
        <HomeDeferredSection section="about" />
        <HomeDeferredSection section="pricing" />
        <HomeDeferredSection section="contact" />
        {/*not needed right now but we left it just in case we needed it in the future*/}
        {/* <FinalCta /> */}
      </main>
    </div>
  );
}
