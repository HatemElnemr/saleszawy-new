'use client'
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { 
  LuBuilding2, 
  LuHandshake, 
  LuRadar, 
  LuSparkles 
} from "react-icons/lu";
import { SectionHeading, Reveal } from "./primitives";

const STEPS = [
  { i: LuBuilding2, t: "أنشئ حساب شركتك", d: "اختر اسم النطاق الفرعي لشركتك وفعّل حسابك في أقل من 60 ثانية بكود التحقق عبر الواتساب." },
  { i: LuRadar, t: "استورد أو اصطد عملاءك", d: "استورد ملفات Excel/CSV أو استخدم محرك صيد الشركات B2B لجلب عملاء مستهدفين فوراً." },
  { i: LuSparkles, t: "فعّل Soli AI والواتساب", d: "اربط رقم شركتك، ودع المساعد الذكي يوزع العملاء ويرد على الاستفسارات ويرسل العروض الرقمية." },
  { i: LuHandshake, t: "أغلق الصفقات وتابع الأرباح", d: "راقب أداء الموظفين، تفاعل العملاء في غرف الصفقات، واحسب العمولات والنمو المالي لحظياً." },
];

export function Steps() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="how-it-works" className="px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="رحلة النجاح مع سيلزواي" title="كيف تبدأ وتضاعف مبيعاتك في" highlight="4 خطوات؟" />
      <div ref={ref} className="relative mx-auto mt-20 max-w-7xl">
        <div className="absolute inset-x-[12%] top-10 hidden h-0.5 rounded-full bg-border lg:block">
          <motion.div style={{ width }} className="h-full rounded-full bg-gradient-brand" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.12} className="relative flex flex-col items-center text-center">
              <div className="relative z-10 grid size-20 place-items-center rounded-3xl border-4 border-background bg-card shadow-float">
                <s.i className="size-8 text-primary" />
                <span className="absolute -top-2 -left-2 grid size-8 place-items-center rounded-full bg-gradient-brand font-en text-sm font-black text-primary-foreground shadow-glow-primary">{i + 1}</span>
              </div>
              <div className="mt-6 rounded-3xl border bg-card/70 p-6 backdrop-blur transition-shadow hover:shadow-float">
                <h3 className="text-lg font-black">{s.t}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}