import {
  LuBuilding2,
  LuGraduationCap,
  LuLandmark,
  LuShoppingBag,
  LuTruck,
} from "react-icons/lu";
import type { IconType } from "react-icons";

export interface LandingLogo {
  name: string;
  icon: IconType;
}

export const LANDING_LOGOS: LandingLogo[] = [
  { name: "مجموعة الأفق للتقنية", icon: LuBuilding2 },
  { name: "متجر الريان العالمي", icon: LuShoppingBag },
  { name: "وسام الشحن والخدمات", icon: LuTruck },
  { name: "عقارات المسار الفاخرة", icon: LuLandmark },
  { name: "أكاديمية التعلم التفاعلي", icon: LuGraduationCap },
];
