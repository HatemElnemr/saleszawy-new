import { LuCreditCard, LuDatabase, LuShoppingBag } from "react-icons/lu";
import type { IconType } from "react-icons";

export interface LandingIntegration {
  icon: IconType;
  title: string;
  description: string;
  tags: string[];
}

export const LANDING_INTEGRATIONS: LandingIntegration[] = [
  {
    icon: LuDatabase,
    title: "تكامل أنظمة ERP والمحاسبة",
    description:
      "ربط المبيعات والمخزون والفواتير مع الأنظمة المحاسبية وسراج وكريستال.",
    tags: ["سراج", "كريستال", "ERP"],
  },
  {
    icon: LuShoppingBag,
    title: "منصة تاجر Link للتجارة الإلكترونية",
    description:
      "مزامنة الطلبات والمخزون التلقائية بجوار محادثة العميل على الواتساب.",
    tags: ["طلبات", "مخزون", "واتساب"],
  },
  {
    icon: LuCreditCard,
    title: "بوابات الدفع الإلكتروني: يسر باي و Stripe",
    description:
      "إنشاء روابط دفع فورية وإرسالها للعميل داخل غرفة الصفقات المباشرة.",
    tags: ["يسر باي", "Stripe", "روابط دفع"],
  },
];
