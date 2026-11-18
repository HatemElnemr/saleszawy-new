import {
  LuBell,
  LuBookOpen,
  LuBot,
  LuChartColumn,
  LuCircleHelp,
  LuCode,
  LuCreditCard,
  LuHouse,
  LuMessageSquare,
  LuPlug,
  LuSettings,
  LuShield,
  LuUsers,
  LuZap,
} from "react-icons/lu";
import type { IconType } from "react-icons";

export interface DocsNavChild {
  name: string;
  href: string;
}

export interface DocsNavItem {
  name: string;
  href: string;
  icon: IconType;
  children?: DocsNavChild[];
}

export const navItems: DocsNavItem[] = [
  { name: "البداية", href: "/docs", icon: LuHouse },
  { name: "مقدمة عن سيلزاوي", href: "/docs/introduction", icon: LuBookOpen },
  {
    name: "البدء السريع",
    href: "/docs/quickstart",
    icon: LuZap,
    children: [
      { name: "إنشاء الحساب", href: "/docs/quickstart/register" },
      { name: "إعداد النظام", href: "/docs/quickstart/setup" },
      { name: "أول محادثة مع AI", href: "/docs/quickstart/first-chat" },
    ],
  },
  {
    name: "مميزات الذكاء الاصطناعي",
    href: "/docs/ai-features",
    icon: LuBot,
    children: [
      { name: "البائع الذكي AI", href: "/docs/ai-features/agent" },
      { name: "تحليل المحادثات", href: "/docs/ai-features/analysis" },
      { name: "التوصيات التلقائية", href: "/docs/ai-features/recommendations" },
    ],
  },
  {
    name: "إدارة العملاء CRM",
    href: "/docs/crm",
    icon: LuUsers,
    children: [
      { name: "دليل العملاء", href: "/docs/crm/database" },
      { name: "متابعة الصفقات", href: "/docs/crm/deals" },
      { name: "تقسيم الجمهور", href: "/docs/crm/segments" },
    ],
  },
  {
    name: "المحادثات والرسائل",
    href: "/docs/messaging",
    icon: LuMessageSquare,
    children: [
      { name: "قنوات التواصل", href: "/docs/messaging/channels" },
      { name: "القوالب الجاهزة", href: "/docs/messaging/templates" },
      { name: "الرد التلقائي", href: "/docs/messaging/auto-reply" },
    ],
  },
  { name: "التقارير والتحليلات", href: "/docs/analytics", icon: LuChartColumn },
  { name: "الإشعارات", href: "/docs/notifications", icon: LuBell },
  { name: "خطط الأسعار", href: "/docs/pricing", icon: LuCreditCard },
  { name: "الإعدادات", href: "/docs/settings", icon: LuSettings },
  {
    name: "التكاملات",
    href: "/docs/integrations",
    icon: LuPlug,
    children: [
      { name: "WhatsApp Business", href: "/docs/integrations/whatsapp" },
      { name: "البريد الإلكتروني", href: "/docs/integrations/email" },
    ],
  },
  { name: "واجهة API", href: "/docs/api", icon: LuCode },
  { name: "الأمان والخصوصية", href: "/docs/security", icon: LuShield },
  { name: "الأسئلة الشائعة", href: "/docs/faq", icon: LuCircleHelp },
];
