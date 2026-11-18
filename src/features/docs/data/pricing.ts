export interface DocsPricingPlan {
  name: string;
  monthlyPrice: string;
  yearlyPrice: string;
  description: string | null;
  buttonText: string;
  isRecommended: boolean;
  features: Array<string | { monthly: string; yearly: string }>;
}

export const DOCS_PRICING_PLANS: DocsPricingPlan[] = [
  {
    name: "الخطة الماسية",
    monthlyPrice: "1,500",
    yearlyPrice: "15,000",
    description: null,
    buttonText: "اشترك",
    isRecommended: false,
    features: [
      "50 عميل فقط",
      "دعم فني مستمر",
      "تقارير يومية وشهرية",
      { monthly: "اشتراك شهري مرن", yearly: "6 شهور فقط" },
      "استجابة عالية",
    ],
  },
  {
    name: "الخطة المقترحة",
    monthlyPrice: "2,600",
    yearlyPrice: "25,000",
    description:
      "تمنح المستخدم تجربة أكثر مرونة وراحة، حيث من خلال هذه الخاصية يمكن لكل مستخدم ضبط النظام أو التطبيق بما يتناسب مع احتياجاته.",
    buttonText: "اشترك الآن",
    isRecommended: true,
    features: [
      "منتجات غير محدودة",
      "دعم فني مستمر",
      "تقارير يومية وشهرية",
      "تحديثات مجانية",
      "استجابة عالية",
    ],
  },
  {
    name: "الخطة المخصصة",
    monthlyPrice: "3,650",
    yearlyPrice: "35,000",
    description: null,
    buttonText: "إشترك",
    isRecommended: false,
    features: [
      "غير محدود",
      "دعم فني خاص",
      "تقارير متقدمة",
      "وصول للـ API",
      "مدير حساب مخصص",
    ],
  },
];
