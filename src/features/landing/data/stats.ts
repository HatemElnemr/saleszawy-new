export interface LandingStat {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  unit?: string;
}

export const LANDING_STATS: LandingStat[] = [
  { value: 4, suffix: "+", label: "قنوات تواصل في صندوق موحد" },
  {
    value: 99.9,
    decimals: 1,
    suffix: "%",
    label: "استقرار الخدمة والبنية السحابية",
  },
  { value: 3, label: "محركات ذكاء اصطناعي مدمجة" },
  { value: 3, label: "تجربة مجانية بكامل الميزات", unit: "أيام" },
];
