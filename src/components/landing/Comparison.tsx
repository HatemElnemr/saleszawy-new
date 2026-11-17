import { 
  LuCheck, 
  LuMinus, 
  LuX 
} from "react-icons/lu";
import { SectionHeading, Reveal } from "./primitives";
import { Logo } from "./Logo";

const ROWS: { f: string; us: string; them: "no" | "partial"; themText: string }[] = [
  { f: "الذكاء الاصطناعي والمساعد Soli AI", us: "مدمج بالكامل", them: "no", themText: "غير متاح" },
  { f: "صندوق وارد موحد للواتساب والقنوات", us: "كل الأرقام والقنوات", them: "no", themText: "هواتف متفرقة" },
  { f: "توزيع العملاء وتعيين المسؤول", us: "آلي ولحظي", them: "partial", themText: "يدوي" },
  { f: "غرف الصفقات والتوقيع الإلكتروني", us: "مدمجة", them: "no", themText: "غير متاح" },
  { f: "احتساب العمولات والحوافز", us: "تلقائي", them: "partial", themText: "جداول يدوية" },
  { f: "ربط السنترال والمكالمات", us: "Yeastar & SIP", them: "no", themText: "غير متاح" },
  { f: "عزل وأمان البيانات", us: "Multi-Tenant مشفر", them: "partial", themText: "ملفات مشتركة" },
];

export function Comparison() {
  return (
    <section id="comparison" className="px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="المقارنة الشاملة" title="لماذا تختار سيلزواي على" highlight="البرامج التقليدية؟" />
      <Reveal className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-[2.5rem] border bg-card shadow-float">
        <div className="grid grid-cols-[1.4fr_1fr_1fr] items-center border-b bg-background/60 text-sm font-extrabold">
          <div className="p-5 text-muted-foreground">الميزة والقدرة التنافسية</div>
          <div className="relative flex items-center justify-center gap-2 bg-primary-tint px-5 py-4"><Logo compact /><span className="text-heading">سيلزواي</span></div>
          <div className="px-5 py-4 text-center text-muted-foreground">الأنظمة القديمة / Excel</div>
        </div>
        {ROWS.map((r, i) => (
          <div key={r.f} className={`grid grid-cols-[1.4fr_1fr_1fr] items-center text-sm transition-colors hover:bg-background/60 ${i < ROWS.length - 1 ? "border-b" : ""}`}>
            <div className="p-4 font-bold text-heading sm:p-5">{r.f}</div>
            
            {/* Column 2: SalesWay (Left-aligned starting point for text/icon) */}
            <div className="flex h-full items-center justify-start gap-2.5 bg-primary-tint/60 p-4 font-bold text-teal sm:p-5">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-teal text-teal-foreground"><LuCheck className="size-3.5" strokeWidth={3} /></span>
              <span className="hidden sm:inline">{r.us}</span>
            </div>
            
            {/* Column 3: Traditional systems (Left-aligned starting point for text/icon) */}
            <div className="flex items-center justify-start gap-2.5 p-4 text-muted-foreground sm:p-5">
              <span className={`grid size-6 shrink-0 place-items-center rounded-full ${r.them === "no" ? "bg-destructive-soft text-destructive" : "bg-amber/10 text-amber"}`}>
                {r.them === "no" ? <LuX className="size-3.5" strokeWidth={3} /> : <LuMinus className="size-3.5" strokeWidth={3} />}
              </span>
              <span className="hidden sm:inline">{r.themText}</span>
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}