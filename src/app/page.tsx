import type { Metadata } from "next";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Logos } from "@/components/landing/Logos";
import { BeforeAfter } from "@/components/landing/BeforeAfter";
import { Features } from "@/components/landing/Features";
import { Capabilities } from "@/components/landing/Capabilities";
import { Pbx } from "@/components/landing/Pbx";
import { Steps } from "@/components/landing/Steps";
import { StatsBand } from "@/components/landing/StatsBand";
import { Comparison } from "@/components/landing/Comparison";
import { Pricing } from "@/components/landing/Pricing";
import { Integrations } from "@/components/landing/Integrations";
import { Faq, Blog } from "@/components/landing/FaqBlog";
import { About, Contact } from "@/components/landing/AboutContact";
import { FinalCta, Footer, WhatsAppFab } from "@/components/landing/Footer";

const TITLE = "سيلزواي Saleszawy - نظام تشغيل المبيعات الأذكى للشركات";
const DESC =
  "سيلزواي: نظام تشغيل المبيعات المتكامل للشركات. إدارة العملاء المحتملين، أتمتة الواتساب، صائد الشركات B2B، مساعد Soli AI، غرف الصفقات الذكية، وحساب العمولات.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  openGraph: {
    title: TITLE,
    description: DESC,
    type: "website",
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
      <Nav />
      <main>
        <Hero />
        <Logos />
        <BeforeAfter />
        <Features />
        <Capabilities />
        <Pbx />
        <Steps />
        <StatsBand />
        <Comparison />
        <Pricing />
        <Integrations />
        <Faq />
        <Blog />
        <About />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}