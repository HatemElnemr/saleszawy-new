"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuCheck, LuRocket, LuGem, LuCrown } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal.client";
import { BillingToggle } from "./BillingToggle.client";
import type { PricingPlan, PlanIconName } from "../types";
import { COMMON_FEATURES } from "../data/plans";

const PLAN_ICONS: Record<PlanIconName, typeof LuRocket> = {
  rocket: LuRocket,
  gem: LuGem,
  crown: LuCrown,
};

const CURRENCY_LABELS: Record<string, string> = {
  EGP: "ج.م",
  SAR: "ر.س",
  AED: "د.إ",
  USD: "$",
};

export interface PricingGridProps {
  plans: PricingPlan[];
  common?: string[];
  isLanding?: boolean;
  layoutId?: string;
  monthlyLabel?: string;
  yearlyLabel?: string;
  yearlyBadge?: string;
}

export function PricingGrid({
  plans,
  common = COMMON_FEATURES,
  isLanding = false,
  layoutId = "bill-pill",
  monthlyLabel,
  yearlyLabel,
  yearlyBadge,
}: PricingGridProps) {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      {/* Monthly / Annual Toggle */}
      <div className="mt-10 flex justify-center">
        <BillingToggle
          annual={annual}
          onToggle={setAnnual}
          layoutId={layoutId}
          monthlyLabel={monthlyLabel}
          yearlyLabel={yearlyLabel}
          yearlyBadge={yearlyBadge}
        />
      </div>

      {/* Cards Grid: Uniform dimensions across all cards */}
      <div
        className={cn(
          "mx-auto mt-14 flex max-w-6xl snap-x snap-mandatory items-stretch gap-6 overflow-x-auto overscroll-x-contain scroll-smooth px-1 pt-5 pb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          "md:grid md:auto-rows-fr md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pt-5 md:pb-2",
          "lg:grid-cols-3 lg:gap-7",
          !isLanding && "px-4 sm:px-6 lg:px-8",
        )}
      >
        {plans.map((p, i) => {
          const price = annual ? p.annual : p.monthly;
          const Icon = PLAN_ICONS[p.iconName] || LuRocket;
          const currencyLabel = CURRENCY_LABELS[p.currency ?? "EGP"] ?? p.currency ?? "ج.م";
          const planFeatures = p.features && p.features.length > 0 ? p.features : common;

          const cardContent = (
            <div
              className={cn(
                "relative flex h-full w-full flex-col rounded-[2rem] p-6 transition-all duration-300 sm:p-7",
                p.featured
                  ? "beam-border bg-card shadow-glow-primary"
                  : "border bg-card shadow-card hover:-translate-y-1 hover:shadow-float",
              )}
            >
              {(p.featured || p.badge) && (
                <span className="beam-badge absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-brand px-4 py-1 text-center text-xs font-extrabold leading-5 text-primary-foreground shadow-glow-primary">
                  ✦ {p.badge || "الخيار الأكثر طلباً لفرق المبيعات"}
                </span>
              )}

              {/* Card Header */}
              <div className="flex min-h-[3.5rem] items-center gap-3">
                <span
                  className={cn(
                    "grid size-12 shrink-0 place-items-center rounded-2xl",
                    p.featured
                      ? "bg-gradient-brand text-primary-foreground"
                      : "bg-primary-tint text-primary",
                  )}
                >
                  <Icon className="size-6" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xl font-black leading-snug text-heading">
                    {p.name}{" "}
                    {p.note && <span className="align-middle">{p.note}</span>}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 min-h-[3.5rem] text-sm leading-7 text-muted-foreground">
                {p.desc}
              </p>

              {/* Price Row */}
              <div className="mt-6 flex min-h-[3rem] flex-wrap items-end gap-2">
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={price}
                    initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
                    className={cn(
                      "font-en text-4xl font-black leading-none sm:text-5xl",
                      p.featured ? "text-gradient-brand" : "text-heading",
                    )}
                  >
                    {!isLanding && price === 0
                      ? "مجاناً"
                      : price.toLocaleString("en-US")}
                  </motion.span>
                </AnimatePresence>
                {(!isLanding || price !== 0) && (
                  <span className="pb-1 text-xs font-bold text-muted-foreground sm:text-sm">
                    {currencyLabel} / {annual ? "سنوياً" : "شهرياً"}
                  </span>
                )}
              </div>

              <div className="my-6 h-px w-full bg-border" />

              {/* Features List */}
              <ul className="flex flex-1 flex-col gap-3">
                {[p.seats, p.leads, ...planFeatures].map((f, k) => (
                  <li key={`${f}-${k}`} className="flex items-start gap-3 text-sm">
                    <span
                      className={cn(
                        "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                        k < 2
                          ? "bg-primary text-primary-foreground"
                          : "bg-teal-soft text-teal",
                      )}
                    >
                      <LuCheck className="size-3" strokeWidth={3} />
                    </span>
                    <span
                      className={cn(
                        "leading-6",
                        k < 2
                          ? "font-extrabold text-heading"
                          : "font-semibold text-foreground/90",
                      )}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Identical CTA Button Dimensions Across All Cards */}
              <Button
                asChild
                variant={p.featured ? "brand" : i === 0 ? "hero" : "soft"}
                className="mt-8 h-12 w-full rounded-xl px-6 text-sm font-bold sm:text-base"
              >
                <a
                  href={p.href}
                  className="flex h-full w-full items-center justify-center"
                >
                  {p.cta}
                </a>
              </Button>
            </div>
          );

          const wrapperClass =
            "flex h-full w-[84vw] max-w-[23rem] shrink-0 snap-center md:w-auto md:max-w-none md:shrink md:snap-align-none";

          if (isLanding) {
            return (
              <Reveal key={p.id || p.name} delay={i * 0.1} className={wrapperClass}>
                {cardContent}
              </Reveal>
            );
          }

          return (
            <div key={p.id || p.name} className={wrapperClass}>
              {cardContent}
            </div>
          );
        })}
      </div>
    </>
  );
}
