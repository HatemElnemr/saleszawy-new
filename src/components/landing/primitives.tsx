'use client'
import { animate, motion, useInView, useMotionValue, useTransform, type HTMLMotionProps } from "framer-motion";
import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

export const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  ...rest
}: { children: ReactNode; delay?: number; y?: number; className?: string } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 2,
  className,
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) =>
    `${prefix}${v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`,
  );
  useEffect(() => {
    if (!inView) return;
    const c = animate(mv, to, { duration, ease });
    return () => c.stop();
  }, [inView, to, duration, mv]);
  return (
    <motion.span ref={ref} className={cn("font-en tabular-nums", className)}>
      {text}
    </motion.span>
  );
}

export function Eyebrow({ children, tone = "primary", className }: { children: ReactNode; tone?: "primary" | "teal" | undefined; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold shadow-card",
        tone === "primary" ? "border-primary-soft bg-card text-primary" : "border-teal-soft bg-card text-teal",
        className,
      )}
    >
      <span className="relative flex size-2">
        <span className={cn("absolute inline-flex size-full rounded-full animate-ping-soft", tone === "primary" ? "bg-primary" : "bg-teal")} />
        <span className={cn("relative inline-flex size-2 rounded-full", tone === "primary" ? "bg-primary" : "bg-teal")} />
      </span>
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  tone,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  highlight?: ReactNode;
  subtitle?: ReactNode;
  tone?: "primary" | "teal";
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <Reveal className={cn("flex flex-col gap-5", align === "center" ? "items-center text-center mx-auto max-w-3xl" : "items-start text-start max-w-2xl", className)}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 className="text-3xl font-black leading-[1.3] sm:text-4xl md:text-5xl md:leading-tight">
        {title} {highlight && <span className="text-gradient-brand">{highlight}</span>}
      </h2>
      {subtitle && <p className="text-base leading-8 text-muted-foreground md:text-lg">{subtitle}</p>}
    </Reveal>
  );
}

/** Card with a mouse-following gradient border + glow. */
export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={onMove} className={cn("spotlight rounded-3xl border bg-card shadow-card transition-transform duration-500 hover:-translate-y-1", className)}>
      {children}
    </div>
  );
}