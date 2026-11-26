import type { IconType } from "react-icons";
import {
  LuBot,
  LuCheck,
  LuCrosshair,
  LuFileText,
  LuMessageCircle,
  LuShieldCheck,
  LuTrophy,
  LuUsers,
} from "react-icons/lu";
import { LOGIN_URL, REGISTER_URL } from "@/config/site";

export const BEFORE_POINTS = [
  "رسائل العملاء موزعة على هواتف شخصية وحسابات متفرقة.",
  "العميل يضطر لإعادة شرح استفساره لكل موظف مبيعات جديد.",
  "فرص بيعية وتوصيات عملاء تُنسى تماماً داخل الدردشات.",
  "غياب كامل للرقابة: لا أحد يعرف من رد ومتى وكيف أغلقت الصفقة.",
];

export const CHAOS_MESSAGES = [
  { t: "هل وصلكم طلبي؟", x: "8%", y: "10%", r: -8 },
  { t: "مين المسؤول عن حسابي؟", x: "52%", y: "4%", r: 6 },
  { t: "رسالة بدون رد · 3 أيام", x: "30%", y: "34%", r: -3 },
  { t: "أعيد شرح طلبي للمرة الثالثة 😤", x: "4%", y: "58%", r: 5 },
  { t: "العرض ضاع في الشات", x: "56%", y: "52%", r: -7 },
  { t: "مكالمة فائتة", x: "34%", y: "78%", r: 4 },
];

export const UNIFIED_INBOX_ROWS = [
  { n: "سارة أحمد", s: "مسندة إلى: أحمد · متابعة اليوم 4م", c: "bg-success" },
  { n: "متجر الريان", s: "صفقة 12,000 ر.س · مرحلة العرض", c: "bg-primary" },
  { n: "خالد منصور", s: "حجز موعد الخميس 6:00 م ✓", c: "bg-teal" },
  { n: "ليلى عمر", s: "تذكرة #1042 · تم الحل", c: "bg-amber" },
];

export const DASHBOARD_TABS = [
  { id: "crm", label: "لوحة التحكم والـ CRM", icon: "dashboard" },
  { id: "chat", label: "مركز الواتساب وسولي AI", icon: "chat" },
  { id: "deal", label: "غرف الصفقات", icon: "deal" },
] as const;

export const DASHBOARD_BARS = [38, 52, 44, 68, 58, 80, 72, 94, 86, 100, 90, 112];

export const DASHBOARD_DEALS = [
  { n: "م. عبدالله القحطاني", c: "شركة الأفق للتقنية | واتساب متصل", v: "45,000", s: "عقد مرسل (Deal Room)", p: 92 },
  { n: "د. سارة المنصور", c: "مجموعة المنصور الطبية | صيد B2B", v: "72,000", s: "مفاوضات متقدمة", p: 85 },
];

export const DASHBOARD_CHATS = [
  { n: "عبدالله القحطاني", m: "هل العرض يشمل الربط مع نظام المحاسبة؟" },
  { n: "متجر الريان", m: "شكرًا، تم الاستلام" },
  { n: "سارة أحمد", m: "شكرًا، تم الاستلام" },
];

export const SOLI_SATS: Array<{ id: string; icon: IconType; x: number; y: number; label: string; action: string }> = [
  { id: "wa", icon: LuMessageCircle, x: 178, y: 188, label: "واتساب", action: "يرد على محادثة واتساب جديدة" },
  { id: "doc", icon: LuFileText, x: 228, y: 48, label: "العروض", action: "يولّد عرض سعر تفاعلي" },
  { id: "win", icon: LuTrophy, x: 668, y: 48, label: "العمولات", action: "يحتسب عمولة الصفقة تلقائياً" },
  { id: "hunt", icon: LuCrosshair, x: 718, y: 188, label: "صائد B2B", action: "يكتشف شركات مستهدفة جديدة" },
  { id: "team", icon: LuUsers, x: 668, y: 328, label: "الفريق", action: "يُسند العميل للمندوب الأنسب" },
  { id: "sec", icon: LuShieldCheck, x: 228, y: 328, label: "الأمان", action: "يتحقق من صلاحيات الوصول" },
];

export const SOLI_CHIPS: Array<{ x: number; y: number; r: number; w: number; icon: IconType; title: string; sub: string; tone: "teal" | "primary"; delay: number }> = [
  { x: -40, y: 6, r: -4, w: 206, icon: LuUsers, title: "عميل جديد مُسند", sub: "إلى أحمد · فرع الرياض", tone: "primary", delay: 0.2 },
  { x: 717, y: 10, r: 3, w: 211, icon: LuFileText, title: "عرض سعر جاهز", sub: "تم توليده من المحادثة", tone: "primary", delay: 0.35 },
  { x: -34, y: 330, r: 4, w: 186, icon: LuCheck, title: "تم إغلاق الصفقة", sub: "منذ ثوانٍ", tone: "teal", delay: 0.5 },
  { x: 748, y: 361, r: -3, w: 205, icon: LuBot, title: "Soli رد تلقائياً", sub: "خلال 1.2 ثانية", tone: "teal", delay: 0.65 },
];

export const CONSULTATION_PERKS = [
  "عرض توضيحي مخصص لطبيعة نشاطك وفروعك",
  "ترشيح الباقة الأنسب لحجم فريق المبيعات",
  "إجابة فورية حول الربط والعمولات والذكاء الاصطناعي",
];

export const FEATURE_INBOX_ROWS = [
  { n: "سارة أحمد", m: "مرحبًا، أبحث عن خدمة لتنظيم تواصل فريقنا مع العملاء.", t: "09:41", tag: "جديدة" },
  { n: "متجر الريان", m: "هل الطلب جاهز للتوصيل؟", t: "09:20" },
  { n: "خالد منصور", m: "أريد حجز موعد يوم الخميس", t: "08:55" },
];

export const FEATURE_AI_SOURCES = [
  { icon: "knowledge", label: "قاعدة المعرفة" },
  { icon: "sheets", label: "Google Sheets" },
  { icon: "booking", label: "الحجوزات" },
];

export const FEATURE_BOOKING_SLOTS = ["4:00 م", "5:00 م", "6:00 م", "7:00 م"];

export const FEATURE_PIPELINE_STAGES = ["عميل جديد", "عرض سعر", "صفقة ناجحة"];

export const FEATURE_INTEGRATIONS = [
  "تاجر لينك",
  "سراج",
  "كريستال",
  "يسر باي",
  "Google Sheets",
  "API",
];

export const DEFAULT_PLATFORM_LINKS = [
  ["/#about", "عن سيلزواي"],
  ["/#features", "المميزات والحلول"],
  ["/#pbx", "ربط السنترال"],
  ["/#pricing", "باقات الأسعار"],
] as const;

export const DEFAULT_ACCOUNT_LINKS = [
  [LOGIN_URL, "تسجيل دخول المشتركين"],
  [REGISTER_URL, "تسجيل شركة جديدة"],
  ["/#faq", "الأسئلة الشائعة"],
] as const;
