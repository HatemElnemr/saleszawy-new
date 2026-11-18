import { LuBuilding2, LuHandshake, LuRadar, LuSparkles } from "react-icons/lu";
import type { IconType } from "react-icons";

export interface LandingStep {
  icon: IconType;
  title: string;
  description: string;
}

export const LANDING_STEPS: LandingStep[] = [
  {
    icon: LuBuilding2,
    title: "أنشئ حساب شركتك",
    description:
      "اختر اسم النطاق الفرعي لشركتك وفعّل حسابك في أقل من 60 ثانية بكود التحقق عبر الواتساب.",
  },
  {
    icon: LuRadar,
    title: "استورد أو اصطد عملاءك",
    description:
      "استورد ملفات Excel/CSV أو استخدم محرك صيد الشركات B2B لجلب عملاء مستهدفين فوراً.",
  },
  {
    icon: LuSparkles,
    title: "فعّل Soli AI والواتساب",
    description:
      "اربط رقم شركتك، ودع المساعد الذكي يوزع العملاء ويرد على الاستفسارات ويرسل العروض الرقمية.",
  },
  {
    icon: LuHandshake,
    title: "أغلق الصفقات وتابع الأرباح",
    description:
      "راقب أداء الموظفين، تفاعل العملاء في غرف الصفقات، واحسب العمولات والنمو المالي لحظياً.",
  },
];
