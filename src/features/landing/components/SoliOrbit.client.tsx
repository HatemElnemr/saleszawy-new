"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { 
  LuBot, 
  LuCheck, 
  LuCrosshair, 
  LuFileText, 
  LuMessageCircle, 
  LuShieldCheck, 
  LuSparkles, 
  LuTrophy, 
  LuUsers 
} from "react-icons/lu";
import type { IconType } from "react-icons"; // Equivalent for type LucideIcon
import { cn } from "@/lib/utils";
import { ease } from "@/components/motion/Reveal.client";

/** Soli AI orbit: six capability satellites stream data packets into the AI core. Laid out on a 960×440 stage and scaled to fit. */

const W = 960;
const H = 440;
const CORE = { x: 480, y: 220 };

type Sat = { id: string; icon: IconType; x: number; y: number; label: string; action: string };

const SATS: Sat[] = [
  { id: "wa", icon: LuMessageCircle, x: 178, y: 188, label: "واتساب", action: "يرد على محادثة واتساب جديدة" },
  { id: "doc", icon: LuFileText, x: 228, y: 48, label: "العروض", action: "يولّد عرض سعر تفاعلي" },
  { id: "win", icon: LuTrophy, x: 668, y: 48, label: "العمولات", action: "يحتسب عمولة الصفقة تلقائياً" },
  { id: "hunt", icon: LuCrosshair, x: 718, y: 188, label: "صائد B2B", action: "يكتشف شركات مستهدفة جديدة" },
  { id: "team", icon: LuUsers, x: 668, y: 328, label: "الفريق", action: "يُسند العميل للمندوب الأنسب" },
  { id: "sec", icon: LuShieldCheck, x: 228, y: 328, label: "الأمان", action: "يتحقق من صلاحيات الوصول" },
];

const CHIPS: { x: number; y: number; r: number; w: number; icon: IconType; title: string; sub: string; tone: "teal" | "primary"; delay: number }[] = [
  { x: -40, y: 6, r: -4, w: 206, icon: LuUsers, title: "عميل جديد مُسند", sub: "إلى أحمد · فرع الرياض", tone: "primary", delay: 0.2 },
  { x: 717, y: 10, r: 3, w: 211, icon: LuFileText, title: "عرض سعر جاهز", sub: "تم توليده من المحادثة", tone: "primary", delay: 0.35 },
  { x: -34, y: 330, r: 4, w: 186, icon: LuCheck, title: "تم إغلاق الصفقة", sub: "منذ ثوانٍ", tone: "teal", delay: 0.5 },
  { x: 748, y: 361, r: -3, w: 205, icon: LuBot, title: "Soli رد تلقائياً", sub: "خلال 1.2 ثانية", tone: "teal", delay: 0.65 },
];

const center = (s: Sat) => ({ cx: s.x + 32, cy: s.y + 32 });

export function SoliOrbit({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      if (!e) return;
      const w = e.contentRect.width;
      setScale(w < 768 ? Math.min(1, w / W) : Math.min(1, w / 1040));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % SATS.length), 2600);
    return () => clearInterval(t);
  }, [paused]);

  const showChips = scale > 0.62;
  const current = SATS[active] ?? SATS[0]!;

  return (
    <div
      ref={wrap}
      className={cn("relative mx-auto w-full max-w-[1040px]", className)}
      style={{ height: scale < 0.75 ? "auto" : H * scale }}
    >
      {scale < 0.75 ? (
        <div className="rounded-3xl border bg-card p-4 shadow-card sm:p-5">
          <div className="flex items-center gap-3 rounded-2xl bg-teal-tint p-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-teal text-teal-foreground shadow-glow-teal">
              <LuSparkles className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block font-en text-sm font-black text-heading">Soli AI</span>
              <span className="block text-xs leading-5 text-muted-foreground">{current.action}</span>
            </span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 min-[400px]:grid-cols-3">
            {SATS.map((sat, index) => {
              const Icon = sat.icon;
              const isActive = index === active;
              return (
                <button
                  key={sat.id}
                  type="button"
                  onClick={() => setActive(index)}
                  className={cn(
                    "flex min-h-11 min-w-0 items-center gap-2 rounded-xl border p-2 text-start text-xs font-bold transition-colors md:min-h-0",
                    isActive
                      ? "border-teal/40 bg-teal-tint text-teal"
                      : "bg-background text-muted-foreground hover:bg-muted",
                  )}
                >
                  <Icon className="size-4 shrink-0" />
                  <span className="truncate">{sat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
      <div
        className="absolute top-0 left-1/2"
        style={{ width: W, height: H, transform: `translateX(-50%) scale(${scale})`, transformOrigin: "top center" }}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Rings & glow */}
        <div className="absolute rounded-full border bg-card/40" style={{ left: 330, top: 70, width: 300, height: 300 }} />
        <motion.div
          aria-hidden
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute rounded-full border-[1.2px] border-dashed border-primary-soft"
          style={{ left: 270, top: 10, width: 420, height: 420 }}
        >
          <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-teal shadow-glow-teal" />
          <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-primary" />
        </motion.div>
        <motion.div
          aria-hidden
          animate={{ opacity: [0.25, 0.45, 0.25], scale: [1, 1.08, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute rounded-full bg-teal blur-[30px]"
          style={{ left: 370, top: 110, width: 220, height: 220 }}
        />

        {/* Wires + data packets streaming inward */}
        <svg aria-hidden viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 overflow-visible" width={W} height={H}>
          {SATS.map((s, i) => {
            const { cx, cy } = center(s);
            const d = `M ${cx} ${cy} L ${CORE.x} ${CORE.y}`;
            const on = i === active;
            return (
              <g key={s.id}>
                <path d={d} stroke="var(--primary-soft)" strokeWidth={1.25} fill="none" />
                <motion.path
                  d={d}
                  stroke="var(--teal)"
                  strokeWidth={2}
                  fill="none"
                  strokeLinecap="round"
                  initial={false}
                  animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                  transition={{ duration: 0.7, ease }}
                />
                {[0, 1].map((k) => (
                  <circle key={k} r={on ? 3.5 : 2.5} fill="var(--teal)">
                    <animateMotion dur={on ? "1.4s" : "2.8s"} repeatCount="indefinite" path={d} begin={`${-(k * (on ? 0.7 : 1.4) + i * 0.37)}s`} />
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur={on ? "1.4s" : "2.8s"} repeatCount="indefinite" begin={`${-(k * (on ? 0.7 : 1.4) + i * 0.37)}s`} />
                  </circle>
                ))}
              </g>
            );
          })}
        </svg>

        {/* Core */}
        <div className="absolute rounded-full border-[1.5px] border-primary-soft" style={{ left: 382, top: 122, width: 196, height: 196 }} />
        {[0, 1].map((k) => (
          <motion.span
            key={k}
            aria-hidden
            className="absolute rounded-full border-2 border-teal"
            style={{ left: 405, top: 145, width: 150, height: 150 }}
            animate={{ scale: [1, 1.55], opacity: [0.5, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, delay: k * 1.3, ease: "easeOut" }}
          />
        ))}
        <motion.div
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute flex flex-col items-center justify-center gap-1 rounded-full bg-teal text-teal-foreground shadow-glow-teal"
          style={{ left: 405, top: 145, width: 150, height: 150 }}
        >
          <span className="absolute inset-2 rounded-full bg-gradient-to-b from-card/25 to-transparent" />
          <motion.span animate={{ rotate: [0, 12, -8, 0] }} transition={{ duration: 3, repeat: Infinity }} className="relative">
            <LuSparkles className="size-9" />
          </motion.span>
          <span className="relative font-en text-lg font-black leading-6">Soli AI</span>
        </motion.div>

        {/* Live caption */}
        <div className="absolute flex justify-center" style={{ left: 300, top: 336, width: 360 }}>
          <div className="flex items-center gap-2 rounded-full border bg-card/90 px-4 py-2 text-sm font-bold shadow-card backdrop-blur" dir="rtl">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping-soft rounded-full bg-teal" />
              <span className="relative inline-flex size-2 rounded-full bg-teal" />
            </span>
            <span className="text-muted-foreground">Soli</span>
            <AnimatePresence mode="wait">
              <motion.span key={current.id} initial={{ opacity: 0, y: 8, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -8, filter: "blur(4px)" }} transition={{ duration: 0.35 }} className="text-heading">
                {current.action}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Satellites */}
        {SATS.map((s, i) => {
          const on = i === active;
          const Icon = s.icon;
          return (
            <div key={s.id} className="absolute" style={{ left: s.x, top: s.y, width: 64, height: 64 }}>
              <motion.button
                type="button"
                aria-label={s.label}
                onMouseEnter={() => { setPaused(true); setActive(i); }}
                onFocus={() => { setPaused(true); setActive(i); }}
                onClick={() => setActive(i)}
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: on ? 1.12 : 1, y: [0, i % 2 ? -5 : 5, 0] }}
                transition={{ opacity: { delay: 0.1 * i }, scale: { type: "spring", stiffness: 300, damping: 18 }, y: { duration: 4 + i * 0.4, repeat: Infinity, ease: "easeInOut" } }}
                className={cn(
                  "grid size-16 cursor-pointer place-items-center rounded-full border bg-card shadow-float transition-colors duration-300",
                  on ? "border-teal text-teal shadow-glow-teal" : "text-primary hover:border-primary-soft",
                )}
              >
                <Icon className="size-[26px]" strokeWidth={2.1} />
              </motion.button>
              <span className={cn("pointer-events-none absolute left-1/2 top-[70px] -translate-x-1/2 whitespace-nowrap text-xs font-extrabold transition-colors", on ? "text-teal" : "text-muted-foreground")}>
                {s.label}
              </span>
            </div>
          );
        })}

        {/* Floating chips */}
        {showChips &&
          CHIPS.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 16, rotate: 0 }}
                animate={{ opacity: 1, y: 0, rotate: c.r }}
                transition={{ delay: 0.6 + c.delay, duration: 0.8, ease }}
                className="absolute"
                style={{ left: c.x, top: c.y, width: c.w }}
              >
                <div className={cn("flex items-center gap-2.5 rounded-2xl border bg-card/95 p-3 shadow-float backdrop-blur", i % 2 ? "animate-float-rev" : "animate-float")} dir="rtl">
                  <span className={cn("grid size-[34px] shrink-0 place-items-center rounded-full", c.tone === "teal" ? "bg-teal text-teal-foreground" : "bg-primary text-primary-foreground")}>
                    <Icon className="size-4" strokeWidth={2.6} />
                  </span>
                  <span className="flex min-w-0 flex-col text-start">
                    <span className="text-xs font-extrabold leading-5 text-heading">{c.title}</span>
                    <span className="truncate text-xs font-semibold leading-5 text-muted-foreground md:text-[11px]">{c.sub}</span>
                  </span>
                </div>
              </motion.div>
            );
          })}
      </div>
      )}
    </div>
  );
}