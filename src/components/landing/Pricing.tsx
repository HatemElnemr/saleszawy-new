'use client'
import { AnimatePresence, motion } from "framer-motion";
import { 
  LuCheck, 
  LuCrown, 
  LuGem, 
  LuRocket 
} from "react-icons/lu";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./primitives";
import { REGISTER_URL } from "./site";

type Plan = {
  name: string;
  icon: typeof LuRocket;
  desc: string;
  monthly: number;
  annual: number;
  seats: string;
  leads: string;
  cta: string;
  href: string;
  featured?: boolean;
  note?: string;
};

const PLANS: Plan[] = [
  { name: "تجربة مجانية (3 أيام)", icon: LuRocket, desc: "باقة متكاملة لتشغيل وأتمتة المبيعات وتوسيع العمليات وزيادة التحويلات.", monthly: 0, annual: 0, seats: "حتى 1 موظف مبيعات", leads: "حتى 1,000 عميل محتمل", cta: "🚀 ابدأ التجربة المجانية", href: `${REGISTER_URL}?plan=1`, note: "🔥" },
  { name: "الماسية", icon: LuGem, desc: "باقة متكاملة لتشغيل وأتمتة المبيعات وتوسيع العمليات وزيادة التحويلات.", monthly: 6500, annual: 49999, seats: "حتى 5 موظفي مبيعات", leads: "حتى 40,000 عميل محتمل", cta: "اشترك الآن في الباقة", href: `${REGISTER_URL}?plan=2`, featured: true },
  { name: "فول اوبشن", icon: LuCrown, desc: "باقة لا محدودة لتشغيل المؤسسات والشركات الكبرى.", monthly: 8000, annual: 79999, seats: "حتى 50 موظفي مبيعات", leads: "حتى 999,999 عميل محتمل", cta: "اشترك الآن في الباقة", href: `${REGISTER_URL}?plan=3` },
];

const COMMON = ["مساعد Soli AI مدمج", "صندوق وارد موحد للواتساب", "غرف الصفقات الذكية", "تقارير وعمولات لحظية"];

export function Pricing() {
  const [annual, setAnnual] = useState(false);
  return (
    <section id="pricing" className="relative px-4 py-28 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-20 -z-10 h-[500px] bg-sky" />
      <SectionHeading
        eyebrow="خطط واضحة وعادلة"
        title="اختر الباقة المناسبة"
        highlight="لحجم أعمالك"
        subtitle="ابدأ بالتجربة المجانية لمدة 3 أيام، بدون الحاجة لبطاقة ائتمان، وقم بالترقية في أي وقت."
      />
      <div className="mt-10 flex justify-center">
        <div className="relative flex rounded-full border bg-card p-1.5 shadow-card">
          {[
            { v: false, l: "اشتراك شهري" },
            { v: true, l: "اشتراك سنوي" },
          ].map((o) => (
            <button key={o.l} onClick={() => setAnnual(o.v)} className={cn("relative flex items-center cursor-pointer gap-2 rounded-full px-6 py-2.5 text-sm font-extrabold transition-colors", annual === o.v ? "text-primary-foreground" : "text-muted-foreground")}>
              {annual === o.v && <motion.span layoutId="bill-pill" className="absolute inset-0 rounded-full bg-primary shadow-glow-primary" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
              <span className="relative">{o.l}</span>
              {o.v && <span className={cn("relative rounded-full px-2 py-0.5 text-[10px]", annual ? "bg-card text-primary" : "bg-teal-soft text-teal")}>وفر 20%</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl items-stretch gap-6 lg:grid-cols-3">
        {PLANS.map((p, i) => {
          const price = annual ? p.annual : p.monthly;
          return (
            <Reveal key={p.name} delay={i * 0.1} className={cn(p.featured && "lg:-my-4")}>
              <div className={cn("relative flex h-full flex-col rounded-[2rem] p-8", p.featured ? "beam-border shadow-glow-primary" : "border bg-card shadow-card")}>
                {p.featured && (
                  <span className="absolute -top-4 right-1/2 translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-brand px-4 py-1.5 text-xs font-extrabold text-primary-foreground shadow-glow-primary">
                    ⭐ الخيار الأكثر طلباً
                  </span>
                )}
                <div className="flex items-center gap-3">
                  <span className={cn("grid size-12 place-items-center rounded-2xl", p.featured ? "bg-gradient-brand text-primary-foreground" : "bg-primary-tint text-primary")}>
                    <p.icon className="size-6" />
                  </span>
                  <h3 className="text-xl font-black">{p.name} {p.note}</h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{p.desc}</p>
                <div className="mt-6 flex items-end gap-2">
                  <AnimatePresence mode="popLayout">
                    <motion.span key={price} initial={{ opacity: 0, y: 20, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -20, filter: "blur(6px)" }} className={cn("font-en text-5xl font-black", p.featured ? "text-gradient-brand" : "text-heading")}>
                      {price.toLocaleString("en-US")}
                    </motion.span>
                  </AnimatePresence>
                  <span className="pb-2 text-sm font-bold text-muted-foreground">ج.م / {annual ? "سنوياً" : "شهرياً"}</span>
                </div>
                <div className="my-6 h-px bg-border" />
                <ul className="flex flex-1 flex-col gap-3">
                  {[p.seats, p.leads, ...COMMON].map((f, k) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <span className={cn("grid size-5 shrink-0 place-items-center rounded-full", k < 2 ? "bg-primary text-primary-foreground" : "bg-teal-soft text-teal")}>
                        <LuCheck className="size-3" strokeWidth={3} />
                      </span>
                      <span className={cn(k < 2 ? "font-extrabold text-heading" : "font-semibold text-foreground")}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild variant={p.featured ? "brand" : i === 0 ? "hero" : "soft"} size="xl" className="mt-8 w-full">
                  <a href={p.href}>{p.cta}</a>
                </Button>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}