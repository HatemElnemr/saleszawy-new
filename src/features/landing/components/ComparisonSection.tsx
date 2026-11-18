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
        <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] items-center border-b bg-background/60 text-xs font-extrabold sm:text-sm">
          <div className="p-3 text-muted-foreground sm:p-5">الميزة والقدرة التنافسية</div>
          <div className="relative flex min-w-0 items-center justify-center gap-1 bg-primary-tint px-2 py-4 sm:gap-2 sm:px-5"><Logo compact /><span className="text-center text-heading">سيلزواي</span></div>
          <div className="px-2 py-4 text-center text-muted-foreground sm:px-5">الأنظمة القديمة / Excel</div>
        </div>
        {COMPARISON_ROWS.map((row, index) => (
          <div key={row.feature} className={`grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] items-center text-sm transition-colors hover:bg-background/60 ${index < COMPARISON_ROWS.length - 1 ? "border-b" : ""}`}>
            <div className="min-w-0 p-3 font-bold text-heading sm:p-5">{row.feature}</div>
            
            {/* Column 2: SalesWay (Left-aligned starting point for text/icon) */}
            <div className="flex h-full min-w-0 items-center justify-center gap-2 bg-primary-tint/60 p-2 font-bold text-teal sm:justify-start sm:gap-2.5 sm:p-5">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-teal text-teal-foreground"><LuCheck className="size-3.5" strokeWidth={3} /></span>
              <span className="hidden sm:inline">{row.saleszawy}</span>
            </div>
            
            {/* Column 3: Traditional systems (Left-aligned starting point for text/icon) */}
            <div className="flex min-w-0 items-center justify-center gap-2 p-2 text-muted-foreground sm:justify-start sm:gap-2.5 sm:p-5">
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