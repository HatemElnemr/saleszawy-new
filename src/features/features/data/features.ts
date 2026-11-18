import {
  HiBolt,
  HiChatBubbleLeftRight,
  HiCheckCircle,
  HiCpuChip,
  HiPhone,
  HiShieldCheck,
} from "react-icons/hi2";
import type { IconType } from "react-icons";

export type FeatureCategory = "whatsapp" | "ai" | "pbx" | "crm";

export interface FeatureTab {
  id: "all" | FeatureCategory;
  label: string;
}

export interface ProductFeature {
  id: number;
  category: FeatureCategory;
  title: string;
  description: string;
  icon: IconType;
  highlight: string;
}

export const FEATURE_TABS: FeatureTab[] = [
  { id: "all", label: "الكل" },
  { id: "whatsapp", label: "إدارة الواتساب الموحدة" },
  { id: "ai", label: "المساعد الذكي (Soli AI)" },
  { id: "pbx", label: "السنترال السحابي (IP-PBX)" },
  { id: "crm", label: "خطوط أنابيب المبيعات" },
];

export const PRODUCT_FEATURES: ProductFeature[] = [
  {
    id: 1,
    category: "whatsapp",
    title: "صندوق وارد موحد لفريق المبيعات",
    description:
      "استقبل جميع محادثات العملاء من أرقام واتساب متعددة في لوحة تحكم واحدة مع توزيع تلقائي ذكي على المندوبين.",
    icon: HiChatBubbleLeftRight,
    highlight: "بدون حد أقصى للأجهزة",
  },
  {
    id: 2,
    category: "ai",
    title: "مساعد مبيعات آلي يعمل بالذكاء الاصطناعي",
    description:
      "Soli AI يرد على استفسارات العملاء على مدار الساعة، يصنف نوايا الشراء، ويؤهل العملاء المحتملين قبل تحويلهم للبشر.",
    icon: HiCpuChip,
    highlight: "دعم لغة عربية فصحى وعامية",
  },
  {
    id: 3,
    category: "pbx",
    title: "ربط كامل مع سنترال Yeastar P-Series",
    description:
      "اتصال بنقرة واحدة (Click-to-Call)، تسجيل المكالمات تلقائياً، وظهور بطاقة العميل على الشاشة فور رنين الهاتف.",
    icon: HiPhone,
    highlight: "تكامل مباشر مع IP-PBX",
  },
  {
    id: 4,
    category: "crm",
    title: "إدارة العملاء المحتملين (Leads Pipeline)",
    description:
      "تابع رحلة كل عميل من أول رسالة وحتى إتمام التعاقد عبر مراحل مرئية وسهلة التخصيص.",
    icon: HiBolt,
    highlight: "تحديثات لحظية للبيانات",
  },
  {
    id: 5,
    category: "whatsapp",
    title: "الردود السريعة والقوالب المعتمدة",
    description:
      "أرسل عروض الأسعار والكتالوجات بنقرة زر واحدة باستخدام قوالب واتساب الرسمية المعتمدة.",
    icon: HiCheckCircle,
    highlight: "سرعة في الرد بنسبة 300%",
  },
  {
    id: 6,
    category: "crm",
    title: "أمان تامة وعزل بيانات (Multi-Tenant)",
    description:
      "تشفير كامل للبيانات بقوة 256-bit SSL مع استضافة آمنة تضمن خصوصية شركتك وعملائك بالكامل.",
    icon: HiShieldCheck,
    highlight: "حماية مطابقة للمعايير العالمية",
  },
];
