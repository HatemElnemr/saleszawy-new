import type { Metadata } from "next";
import { PricingPageContent } from "@/features/pricing/components/PricingPageContent.client";

export const metadata: Metadata = {
  title: "باقات وأسعار سيلزواي | خطط مرنة تناسب جميع أحجام الشركات",
  description:
    "اختر الباقة المناسبة لحجم أعمالك. ابدأ بالتجربة المجانية لمدة 3 أيام، بدون الحاجة لبطاقة ائتمان، وقم بالترقية في أي وقت.",
  alternates: {
    canonical: "/pricing",
  },
};

export default function PricingPage() {
  return <PricingPageContent />;
}
