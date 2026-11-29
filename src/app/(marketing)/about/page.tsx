import type { Metadata } from "next";
import { AboutPageContent } from "@/features/about/components/AboutPageContent.client";

export const metadata: Metadata = {
  title: "عن سيلزواي | خبرة في الاتصالات وبرمجيات الأعمال",
  description:
    "تعرف على سيلزواي ورسالتنا في ربط المبيعات بالمحادثات اليومية عبر نظام CRM آمن ومتكامل.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}