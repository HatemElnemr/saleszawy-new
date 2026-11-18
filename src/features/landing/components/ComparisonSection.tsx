import { 
  LuCheck, 
  LuMinus, 
  LuX 
} from "react-icons/lu";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/motion/Reveal.client";
import { Logo } from "@/components/shared/Logo";
import { COMPARISON_ROWS } from "@/features/landing/data/comparison";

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
        {COMPARISON_ROWS.map((row, index) => (
          <div key={row.feature} className={`grid grid-cols-[1.4fr_1fr_1fr] items-center text-sm transition-colors hover:bg-background/60 ${index < COMPARISON_ROWS.length - 1 ? "border-b" : ""}`}>
            <div className="p-4 font-bold text-heading sm:p-5">{row.feature}</div>
            
            {/* Column 2: SalesWay (Left-aligned starting point for text/icon) */}
            <div className="flex h-full items-center justify-start gap-2.5 bg-primary-tint/60 p-4 font-bold text-teal sm:p-5">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-teal text-teal-foreground"><LuCheck className="size-3.5" strokeWidth={3} /></span>
              <span className="hidden sm:inline">{row.saleszawy}</span>
            </div>
            
            {/* Column 3: Traditional systems (Left-aligned starting point for text/icon) */}
            <div className="flex items-center justify-start gap-2.5 p-4 text-muted-foreground sm:p-5">
              <span className={`grid size-6 shrink-0 place-items-center rounded-full ${row.otherSystems === "no" ? "bg-destructive-soft text-destructive" : "bg-amber/10 text-amber"}`}>
                {row.otherSystems === "no" ? <LuX className="size-3.5" strokeWidth={3} /> : <LuMinus className="size-3.5" strokeWidth={3} />}
              </span>
              <span className="hidden sm:inline">{row.otherSystemsText}</span>
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}