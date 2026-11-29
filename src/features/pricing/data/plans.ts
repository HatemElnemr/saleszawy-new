import type { PricingPlan } from "../types";
import { REGISTER_URL } from "@/config/site";

export const COMMON_FEATURES: string[] = [
  "مساعد Soli AI مدمج",
  "صندوق وارد موحد للواتساب",
  "غرف الصفقات الذكية",
  "تقارير وعمولات لحظية",
];

export const PLANS: PricingPlan[] = [
  {
    id: "1",
    name: "تجربة مجانية (3 أيام)",
    iconName: "rocket",
    desc: "باقة متكاملة لتشغيل وأتمتة المبيعات وتوسيع العمليات وزيادة التحويلات.",
    monthly: 0,
    annual: 0,
    seats: "حتى 1 موظف مبيعات",
    leads: "حتى 1,000 عميل محتمل",
    cta: "🚀 ابدأ التجربة المجانية",
    href: `${REGISTER_URL}?plan=1`,
    note: "🔥",
  },
  {
    id: "2",
    name: "الماسية",
    iconName: "gem",
    desc: "باقة متكاملة لتشغيل وأتمتة المبيعات وتوسيع العمليات وزيادة التحويلات.",
    monthly: 6500,
    annual: 49999,
    seats: "حتى 5 موظفي مبيعات",
    leads: "حتى 40,000 عميل محتمل",
    cta: "اشترك الآن في الباقة",
    href: `${REGISTER_URL}?plan=2`,
    featured: true,
  },
  {
    id: "3",
    name: "فول اوبشن",
    iconName: "crown",
    desc: "باقة لا محدودة لتشغيل المؤسسات والشركات الكبرى.",
    monthly: 8000,
    annual: 79999,
    seats: "حتى 50 موظفي مبيعات",
    leads: "حتى 999,999 عميل محتمل",
    cta: "اشترك الآن في الباقة",
    href: `${REGISTER_URL}?plan=3`,
  },
];

export const LANDING_PLANS: PricingPlan[] = PLANS.map((plan) => ({
  ...plan,
  href: `https://saleszawy.com/register-company?plan=${plan.id}`,
}));
