export interface ComparisonRow {
  feature: string;
  saleszawy: string;
  otherSystems: "no" | "partial";
  otherSystemsText: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "الذكاء الاصطناعي والمساعد Soli AI",
    saleszawy: "مدمج بالكامل",
    otherSystems: "no",
    otherSystemsText: "غير متاح",
  },
  {
    feature: "صندوق وارد موحد للواتساب والقنوات",
    saleszawy: "كل الأرقام والقنوات",
    otherSystems: "no",
    otherSystemsText: "هواتف متفرقة",
  },
  {
    feature: "توزيع العملاء وتعيين المسؤول",
    saleszawy: "آلي ولحظي",
    otherSystems: "partial",
    otherSystemsText: "يدوي",
  },
  {
    feature: "غرف الصفقات والتوقيع الإلكتروني",
    saleszawy: "مدمجة",
    otherSystems: "no",
    otherSystemsText: "غير متاح",
  },
  {
    feature: "احتساب العمولات والحوافز",
    saleszawy: "تلقائي",
    otherSystems: "partial",
    otherSystemsText: "جداول يدوية",
  },
  {
    feature: "ربط السنترال والمكالمات",
    saleszawy: "Yeastar & SIP",
    otherSystems: "no",
    otherSystemsText: "غير متاح",
  },
  {
    feature: "عزل وأمان البيانات",
    saleszawy: "Multi-Tenant مشفر",
    otherSystems: "partial",
    otherSystemsText: "ملفات مشتركة",
  },
];
