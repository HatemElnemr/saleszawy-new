export interface LandingFaq {
  question: string;
  answer: string;
}

export const LANDING_FAQS: LandingFaq[] = [
  {
    question: "كيف تضمنون سرية وعزل بيانات شركتي وعملائي؟",
    answer:
      "تعمل منصة سيلزواي بمعمارية Multi-Tenant معزولة تماماً. بيانات كل شركة مشفرة ومحمية ولا يمكن لأي شركة ثانية الوصول إليها.",
  },
  {
    question: "هل يمكنني تجربة المنظومة مجاناً قبل الدفع؟",
    answer:
      "نعم! نمنح كل شركة جديدة فترة تجربة مجانية كاملة لاكتشاف قوة المساعد الذكي Soli، ربط الواتساب، وإدارة المبيعات.",
  },
];
