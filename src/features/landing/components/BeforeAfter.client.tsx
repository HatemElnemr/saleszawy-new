"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { LuCheck, LuX } from "react-icons/lu";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ease } from "@/components/motion/Reveal.client";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { splitTitleHighlight } from "@/features/landing/utils/heading";
import type { ProblemSolutionBlockData } from "@/types/page-block";

const BEFORE_POINTS = [
  "رسائل العملاء موزعة على هواتف شخصية وحسابات متفرقة.",
  "العميل يضطر لإعادة شرح استفساره لكل موظف مبيعات جديد.",
  "فرص بيعية وتوصيات عملاء تُنسى تماماً داخل الدردشات.",
  "غياب كامل للرقابة: لا أحد يعرف من رد ومتى وكيف أغلقت الصفقة.",
];

const CHAOS = [
  { t: "هل وصلكم طلبي؟", x: "8%", y: "10%", r: -8 },
  { t: "مين المسؤول عن حسابي؟", x: "52%", y: "4%", r: 6 },
  { t: "رسالة بدون رد · 3 أيام", x: "30%", y: "34%", r: -3 },
  { t: "أعيد شرح طلبي للمرة الثالثة 😤", x: "4%", y: "58%", r: 5 },
  { t: "العرض ضاع في الشات", x: "56%", y: "52%", r: -7 },
  { t: "مكالمة فائتة", x: "34%", y: "78%", r: 4 },
];

export function BeforeAfter() {
  const [after, setAfter] = useState(true);

  const { data: block, isLoading } = usePageBlock<ProblemSolutionBlockData>(
    "home",
    "problem_solution",
  );

  if (isLoading && !block) {
    return (
      <section className="relative px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
          <div className="h-7 w-32 animate-pulse rounded-full bg-muted" />
          <div className="h-12 w-80 animate-pulse rounded-2xl bg-muted" />
          <div className="h-8 w-full max-w-xl animate-pulse rounded-xl bg-muted/70" />
        </div>
        <div className="mx-auto mt-14 grid max-w-6xl gap-8 lg:grid-cols-2">
          <div className="h-95 animate-pulse rounded-[2rem] bg-card border" />
          <div className="h-80 animate-pulse rounded-[2rem] bg-card/70 border" />
        </div>
      </section>
    );
  }

  if (!block) {
    return null;
  }

  const { title, highlight } = splitTitleHighlight(block.title);
  const afterPoints = block.points ?? [];
  const activePoints = after ? afterPoints : BEFORE_POINTS;

  return (
    <section className="relative px-4 py-28 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow={block.eyebrow}
        title={title}
        highlight={highlight}
        subtitle={block.subtitle}
      />

      <div className="mx-auto mt-12 flex justify-center">
        <div className="relative flex rounded-full border bg-card p-1.5 shadow-card">
          {[
            { v: false, l: block.before_label },
            { v: true, l: block.after_label },
          ].map((o) => (
            <button
              key={o.l}
              type="button"
              onClick={() => setAfter(o.v)}
              className={cn(
                "relative cursor-pointer rounded-full px-6 py-2.5 text-sm font-extrabold transition-colors",
                after === o.v
                  ? o.v
                    ? "text-teal-foreground"
                    : "text-destructive-foreground"
                  : "text-muted-foreground",
              )}
            >
              {after === o.v && (
                <motion.span
                  layoutId="ba-pill"
                  className={cn(
                    "absolute inset-0 rounded-full",
                    o.v ? "bg-teal shadow-glow-teal" : "bg-destructive",
                  )}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative">{o.l}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl items-center gap-8 lg:grid-cols-2">
        {/* Visual */}
        <div
          className={cn(
            "relative h-95 overflow-hidden rounded-[2rem] border shadow-float transition-colors duration-700",
            after ? "bg-teal-tint" : "bg-destructive-soft",
          )}
        >
          <div className="absolute inset-0 bg-grid opacity-60" />
          <AnimatePresence mode="popLayout">
            {!after ? (
              <motion.div
                key="chaos"
                className="absolute inset-0"
                exit={{ opacity: 0 }}
              >
                {CHAOS.map((c, i) => (
                  <motion.div
                    key={c.t}
                    initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      rotate: c.r,
                      y: [0, -6, 0],
                    }}
                    transition={{
                      delay: i * 0.08,
                      duration: 0.5,
                      y: { repeat: Infinity, duration: 3 + i * 0.4 },
                    }}
                    style={{ right: c.x, top: c.y }}
                    className="absolute flex items-center gap-2 rounded-2xl border border-destructive/20 bg-card px-4 py-2.5 text-sm font-bold text-heading shadow-card"
                  >
                    <span className="size-2 rounded-full bg-destructive" />
                    {c.t}
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="order"
                className="absolute inset-0 flex flex-col justify-center gap-3 p-8"
                exit={{ opacity: 0 }}
              >
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm font-extrabold text-heading">
                    صندوق الوارد الموحد
                  </span>
                  <span className="rounded-full bg-card px-3 py-1 text-xs font-bold text-teal shadow-card md:text-[11px]">
                    كل القنوات · مكان واحد
                  </span>
                </div>
                {[
                  {
                    n: "سارة أحمد",
                    s: "مسندة إلى: أحمد · متابعة اليوم 4م",
                    c: "bg-success",
                  },
                  {
                    n: "متجر الريان",
                    s: "صفقة 12,000 ر.س · مرحلة العرض",
                    c: "bg-primary",
                  },
                  {
                    n: "خالد منصور",
                    s: "حجز موعد الخميس 6:00 م ✓",
                    c: "bg-teal",
                  },
                  { n: "ليلى عمر", s: "تذكرة #1042 · تم الحل", c: "bg-amber" },
                ].map((r, i) => (
                  <motion.div
                    key={r.n}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.6, ease }}
                    className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-card"
                  >
                    <span
                      className={cn(
                        "grid size-10 place-items-center rounded-full text-sm font-bold text-primary-foreground",
                        r.c,
                      )}
                    >
                      {r.n[0]}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-heading">{r.n}</p>
                      <p className="text-xs text-muted-foreground">{r.s}</p>
                    </div>
                    <LuCheck className="size-4 text-teal" />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Copy */}
        <AnimatePresence mode="wait">
          <motion.div
            key={String(after)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease }}
          >
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold",
                after
                  ? "bg-teal-soft text-teal"
                  : "bg-destructive-soft text-destructive",
              )}
            >
              {after ? `✅ ${block.after_label}` : `❌ ${block.before_label}`}
            </span>
            <h3 className="mt-4 text-3xl font-black sm:text-4xl">
              {after ? block.after_title : block.before_label}
            </h3>
            <ul className="mt-8 flex flex-col gap-4">
              {activePoints.map((t, idx) => (
                <li key={`${t}-${idx}`} className="flex items-start gap-3">
                  <span
                    className={cn(
                      "mt-1 grid size-6 shrink-0 place-items-center rounded-full",
                      after
                        ? "bg-teal text-teal-foreground"
                        : "bg-destructive text-destructive-foreground",
                    )}
                  >
                    {after ? (
                      <LuCheck className="size-3.5" strokeWidth={3} />
                    ) : (
                      <LuX className="size-3.5" strokeWidth={3} />
                    )}
                  </span>
                  <span className="text-base leading-8 text-foreground">
                    {t}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
