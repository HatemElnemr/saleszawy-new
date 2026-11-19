'use client'
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { 
  LuArrowLeft, 
  LuBadgeCheck, 
  LuBot, 
  LuCirclePlay, 
  LuRocket, 
  LuTrendingUp 
} from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/motion/CountUp.client";
import { ease } from "@/components/motion/Reveal.client";
import { DashboardMockup } from "./DashboardMockup.client";
import { SoliOrbit } from "./SoliOrbit.client";

const LINE1 = "نظام المبيعات الأذكى لشركتك..".split(" ");
const LINE2 = "من أول تواصل حتى إغلاق الصفقة";

export function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 right-[-10%] size-[42rem] animate-aurora rounded-full bg-primary-soft opacity-80 blur-3xl" />
      <div className="absolute -top-20 left-[-15%] size-[38rem] animate-aurora rounded-full bg-teal-soft opacity-90 blur-3xl [animation-delay:-6s]" />
      <div className="absolute top-[30%] left-[30%] size-[30rem] animate-aurora rounded-full bg-primary-tint blur-3xl [animation-delay:-12s]" />
      <div className="absolute inset-0 bg-lines" />
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 sm:pt-40">
      <Aurora />
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="flex justify-center">
          <a href="#features" className="group inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-card bg-card/70 py-1.5 ps-1.5 pe-4 text-xs font-bold shadow-card backdrop-blur-md transition hover:shadow-float sm:flex-nowrap sm:text-sm">
            <span className="rounded-full bg-gradient-brand px-2.5 py-1 text-xs text-primary-foreground md:text-[11px]">الجيل الجديد</span>
            <span className="text-heading">منظومة مبيعات مدعومة بـ <span className="font-en">DeepSeek · Groq · OpenAI</span></span>
            <LuArrowLeft className="size-3.5 text-primary transition-transform group-hover:-translate-x-1" />
          </a>
        </motion.div>

        <h1 className="mx-auto mt-8 max-w-6xl text-balance text-[clamp(2rem,7vw,2.4rem)] font-black leading-[1.3] sm:text-6xl md:text-[4rem] lg:text-[4.6rem] lg:leading-[1.25]">
          <span className="block">
            {LINE1.map((w, i) => (
              <motion.span key={i} initial={{ opacity: 0, y: 40, filter: "blur(12px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease }} className="inline-block whitespace-pre">
                {w}{" "}
              </motion.span>
            ))}
          </span>
          <motion.span initial={{ opacity: 0, y: 40, filter: "blur(14px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.1, delay: 0.55, ease }} className="block">
            <span className="text-gradient-brand">{LINE2}</span>
          </motion.span>
        </h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.9, ease }} className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
          أدر مبيعاتك، فروعك، وعملاءك في منصة واحدة فائقة السرعة. ادمج محادثات الواتساب السحابية، وفعّل المساعد الذكي <b className="font-en text-heading">Soli AI</b> لتوليد العروض التفاعلية وإغلاق الصفقات بضغطة زر.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.05, ease }} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild variant="hero" size="xl" className="w-full sm:w-auto">
            <a href="/register">
              <span className="shine absolute inset-0" />
              <LuRocket className="relative" />
              <span className="relative">ابدأ شركتك مجاناً الآن</span>
            </a>
          </Button>
          <Button asChild variant="glass" size="xl" className="w-full sm:w-auto">
            <a href="#preview">
              <LuCirclePlay className="text-teal" /> معاينة حية للنظام
            </a>
          </Button>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-muted-foreground">
          <LuBadgeCheck className="size-4 text-teal" /> تجربة مجانية 3 أيام · بدون بطاقة ائتمان · ترقية في أي وقت
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.25, ease }} className="mt-14">
          <SoliOrbit />
        </motion.div>

        <motion.dl initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.2, ease }} className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl border bg-border shadow-card md:grid-cols-4">
          {[
            { v: <CountUp to={350} prefix="+" suffix="%" />, l: "سرعة إغلاق الصفقات", c: "text-teal" },
            { v: <span className="font-en">24/7</span>, l: "أتمتة ومساعد Soli AI", c: "text-primary" },
            { v: <CountUp to={100} suffix="%" />, l: "عزل سحابي Multi-Tenant", c: "text-teal" },
            { v: <><CountUp to={0} /> <span className="text-xl">دقيقة</span></>, l: "تأخير في توزيع العملاء", c: "text-primary" },
          ].map((s) => (
            <div key={s.l} className="bg-card/80 px-4 py-6 backdrop-blur">
              <dd className={`text-3xl font-black sm:text-4xl ${s.c}`}>{s.v}</dd>
              <dt className="mt-1 text-xs font-bold text-muted-foreground sm:text-sm">{s.l}</dt>
            </div>
          ))}
        </motion.dl>
      </div>

      <div id="preview" ref={ref} className="relative mx-auto mt-20 max-w-6xl px-4 pb-24 [perspective:1600px] sm:px-6 lg:px-8">
        <div className="absolute inset-x-10 top-20 -z-10 h-2/3 rounded-full bg-gradient-brand opacity-25 blur-[120px]" />
        <motion.div style={{ rotateX, scale, y }} className="relative origin-top [transform-style:preserve-3d]">
          <DashboardMockup />

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.8, ease }} className="absolute -top-10 right-6 hidden animate-float lg:block xl:-right-10">
            <div className="glass flex items-center gap-3 rounded-2xl p-3 pe-5 shadow-float">
              <span className="grid size-10 place-items-center rounded-xl bg-teal text-teal-foreground"><LuTrendingUp className="size-5" /></span>
              <div className="text-start">
                <p className="text-xs font-bold text-muted-foreground md:text-[11px]">صفقة جديدة مغلقة</p>
                <p className="font-en text-base font-extrabold text-heading">45,000 <span className="font-sans text-xs">ر.س</span></p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.6, duration: 0.8, ease }} className="absolute -bottom-10 left-6 hidden animate-float-rev lg:block xl:-left-10">
            <div className="glass flex items-center gap-3 rounded-2xl p-3 pe-5 shadow-float">
              <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground"><LuBot className="size-5" /></span>
              <div className="text-start">
                <p className="text-xs font-bold text-muted-foreground md:text-[11px]">Soli AI رد تلقائياً</p>
                <p className="text-sm font-extrabold text-heading">خلال <span className="font-en">1.2</span> ثانية ⚡</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}