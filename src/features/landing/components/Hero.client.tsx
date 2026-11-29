"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  LuArrowLeft,
  LuBadgeCheck,
  LuBot,
  LuCirclePlay,
  LuRocket,
  LuTrendingUp,
} from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/motion/CountUp.client";
import { LazyViewport } from "@/components/motion/LazyViewport.client";
import { ease } from "@/components/motion/Reveal.client";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import {
  parseStatMetric,
  splitTitleHighlight,
} from "@/features/landing/utils/heading";
import type { HeroBlockData } from "@/types/page-block";

function SoliOrbitPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="min-h-60 rounded-3xl border bg-card/50 animate-pulse lg:min-h-[27.5rem]"
    />
  );
}

function DashboardPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="min-h-[33rem] rounded-[28px] border bg-card/60 animate-pulse lg:min-h-[30rem]"
    />
  );
}

const SoliOrbit = dynamic(
  () => import("./SoliOrbit.client").then((module) => module.SoliOrbit),
  { loading: SoliOrbitPlaceholder },
);
const DashboardMockup = dynamic(
  () =>
    import("./DashboardMockup.client").then((module) => module.DashboardMockup),
  { loading: DashboardPlaceholder },
);

function renderStatValue(rawValue: string | undefined) {
  const parsed = parseStatMetric(rawValue);
  if (parsed.numeric !== null) {
    return (
      <>
        <CountUp
          to={parsed.numeric}
          decimals={parsed.decimals}
          prefix={parsed.prefix}
          suffix={parsed.suffix}
        />
        {parsed.unit && (
          <>
            {" "}
            <span className="text-xl">{parsed.unit}</span>
          </>
        )}
      </>
    );
  }

  return <span className="font-en">{parsed.raw}</span>;
}

export function Aurora() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-40 right-[-10%] size-[42rem] animate-aurora rounded-full bg-primary-soft opacity-80 blur-3xl" />
      <div className="absolute -top-20 left-[-15%] size-[38rem] animate-aurora rounded-full bg-teal-soft opacity-90 blur-3xl [animation-delay:-6s]" />
      <div className="absolute top-[30%] left-[30%] size-[30rem] animate-aurora rounded-full bg-primary-tint blur-3xl [animation-delay:-12s]" />
      <div className="absolute inset-0 bg-lines" />
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.25"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

  const { data: heroBlock, isLoading } = usePageBlock<HeroBlockData>(
    "home",
    "hero",
  );

  const { title: leadTitle, highlight: highlightTitle } = splitTitleHighlight(
    heroBlock?.title,
    4,
  );
  const line1Words = leadTitle ? leadTitle.split(/\s+/) : [];
  const stats = heroBlock?.stats ?? [];

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-32 sm:pt-40"
    >
      <Aurora />
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        {isLoading && !heroBlock ? (
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6">
            <div className="h-9 w-72 animate-pulse rounded-full bg-card/80 border" />
            <div className="h-16 w-full max-w-3xl animate-pulse rounded-3xl bg-card/70" />
            <div className="h-12 w-full max-w-2xl animate-pulse rounded-2xl bg-card/60" />
            <div className="mt-2 flex gap-3">
              <div className="h-14 w-52 animate-pulse rounded-full bg-primary/20" />
              <div className="h-14 w-48 animate-pulse rounded-full bg-card/70 border" />
            </div>
            <div className="mt-8 grid w-full max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl border bg-border md:grid-cols-4">
              {[0, 1, 2, 3].map((idx) => (
                <div key={idx} className="h-24 animate-pulse bg-card/80" />
              ))}
            </div>
          </div>
        ) : heroBlock ? (
          <>
            {(heroBlock.badge_label || heroBlock.badge_text) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease }}
                className="flex justify-center"
              >
                <a
                  href="#features"
                  className="group inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-card bg-card/70 py-1.5 ps-1.5 pe-4 text-xs font-bold shadow-card backdrop-blur-md transition hover:shadow-float sm:flex-nowrap sm:text-sm"
                >
                  {heroBlock.badge_label && (
                    <span className="rounded-full bg-gradient-brand px-2.5 py-1 text-xs text-primary-foreground md:text-[11px]">
                      {heroBlock.badge_label}
                    </span>
                  )}
                  <span className="text-heading">{heroBlock.badge_text}</span>
                  <LuArrowLeft className="size-3.5 text-primary transition-transform group-hover:-translate-x-1" />
                </a>
              </motion.div>
            )}

            <h1 className="mx-auto mt-8 max-w-6xl text-balance text-[clamp(2rem,7vw,2.4rem)] font-black leading-[1.3] sm:text-6xl md:text-[4rem] lg:text-[4.6rem] lg:leading-[1.25]">
              <span className="block">
                {line1Words.map((word, index) => (
                  <motion.span
                    key={`${word}-${index}`}
                    initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.9,
                      delay: 0.15 + index * 0.08,
                      ease,
                    }}
                    className="inline-block whitespace-pre"
                  >
                    {word}{" "}
                  </motion.span>
                ))}
              </span>
              {highlightTitle && (
                <motion.span
                  initial={{ opacity: 0, y: 40, filter: "blur(14px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1.1, delay: 0.55, ease }}
                  className="block"
                >
                  <span className="text-gradient-brand">{highlightTitle}</span>
                </motion.span>
              )}
            </h1>

            {heroBlock.description && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.9, ease }}
                className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9"
              >
                {heroBlock.description}
              </motion.p>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.05, ease }}
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              {heroBlock.primary_cta?.label && (
                <Button
                  asChild
                  variant="hero"
                  size="xl"
                  className="w-full sm:w-auto"
                >
                  <a
                    href={
                      
                      "https://saleszawy.com/register_company"
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="shine absolute inset-0" />
                    <LuRocket className="relative" />
                    <span className="relative">
                      {heroBlock.primary_cta.label}
                    </span>
                  </a>
                </Button>
              )}
              {heroBlock.secondary_cta?.label && (
                <Button
                  asChild
                  variant="glass"
                  size="xl"
                  className="w-full sm:w-auto"
                >
                  <a href={heroBlock.secondary_cta.url || "#preview"}>
                    <LuCirclePlay className="text-teal" />{" "}
                    {heroBlock.secondary_cta.label}
                  </a>
                </Button>
              )}
            </motion.div>

            {heroBlock.note && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 }}
                className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-muted-foreground"
              >
                <LuBadgeCheck className="size-4 text-teal" /> {heroBlock.note}
              </motion.p>
            )}
          </>
        ) : null}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.25, ease }}
          className="mt-10"
        >
          <LazyViewport
            className="mx-auto min-h-60 w-full max-w-[1040px] lg:min-h-[27.5rem]"
            fallback={<SoliOrbitPlaceholder />}
          >
            <SoliOrbit />
          </LazyViewport>
        </motion.div>

        {stats.length > 0 && (
          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.2, ease }}
            className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl border bg-border shadow-card md:grid-cols-4"
          >
            {stats.map((stat, index) => {
              const colorClass = index % 2 === 0 ? "text-teal" : "text-primary";
              return (
                <div
                  key={`${stat.label}-${index}`}
                  className="bg-card/80 px-4 py-6 backdrop-blur"
                >
                  <dd
                    className={`text-3xl font-black sm:text-4xl ${colorClass}`}
                  >
                    {renderStatValue(stat.value)}
                  </dd>
                  <dt className="mt-1 text-xs font-bold text-muted-foreground sm:text-sm">
                    {stat.label}
                  </dt>
                </div>
              );
            })}
          </motion.dl>
        )}
      </div>

      <div
        id="preview"
        ref={ref}
        className="relative mx-auto mt-12 max-w-6xl px-4 pb-16 [perspective:1600px] sm:px-6 lg:px-8"
      >
        <div className="absolute inset-x-10 top-20 -z-10 h-2/3 rounded-full bg-gradient-brand opacity-25 blur-[120px]" />
        <motion.div
          style={{ rotateX, scale, y }}
          className="relative origin-top [transform-style:preserve-3d]"
        >
          <LazyViewport
            className="min-h-[33rem] lg:min-h-[30rem]"
            rootMargin="400px 0px"
            fallback={<DashboardPlaceholder />}
          >
            <DashboardMockup />
          </LazyViewport>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8, ease }}
            className="absolute -top-10 right-6 hidden animate-float lg:block xl:-right-10"
          >
            <div className="glass flex items-center gap-3 rounded-2xl p-3 pe-5 shadow-float">
              <span className="grid size-10 place-items-center rounded-xl bg-teal text-teal-foreground">
                <LuTrendingUp className="size-5" />
              </span>
              <div className="text-start">
                <p className="text-xs font-bold text-muted-foreground md:text-[11px]">
                  صفقة جديدة مغلقة
                </p>
                <p className="font-en text-base font-extrabold text-heading">
                  45,000 <span className="font-sans text-xs">ر.س</span>
                </p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8, ease }}
            className="absolute -bottom-10 left-6 hidden animate-float-rev lg:block xl:-left-10"
          >
            <div className="glass flex items-center gap-3 rounded-2xl p-3 pe-5 shadow-float">
              <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                <LuBot className="size-5" />
              </span>
              <div className="text-start">
                <p className="text-xs font-bold text-muted-foreground md:text-[11px]">
                  Soli AI رد تلقائياً
                </p>
                <p className="text-sm font-extrabold text-heading">
                  خلال <span className="font-en">1.2</span> ثانية ⚡
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
