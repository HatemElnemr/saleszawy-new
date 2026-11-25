"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  LuBuilding2,
  LuHandshake,
  LuRadar,
  LuSparkles,
} from "react-icons/lu";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/motion/Reveal.client";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { splitTitleHighlight } from "@/features/landing/utils/heading";
import type { StepsBlockData } from "@/types/page-block";

const STEP_ICONS = [LuBuilding2, LuRadar, LuSparkles, LuHandshake];

export function Steps() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.6"],
  });
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const { data: stepsBlock, isLoading } = usePageBlock<StepsBlockData>(
    "home",
    "steps",
  );

  if (isLoading && !stepsBlock) {
    return (
      <section
        ref={ref}
        id="how-it-works"
        className="px-4 py-24 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
          <div className="h-7 w-40 animate-pulse rounded-full bg-muted" />
          <div className="h-12 w-80 animate-pulse rounded-2xl bg-muted" />
        </div>
        <div className="mx-auto mt-20 grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-56 animate-pulse rounded-3xl border bg-card/70"
            />
          ))}
        </div>
      </section>
    );
  }

  if (!stepsBlock) {
    return (
      <section
        ref={ref}
        id="how-it-works"
        className="px-4 py-24 sm:px-6 lg:px-8"
      />
    );
  }

  const { title, highlight } = splitTitleHighlight(stepsBlock.title, 2);
  const steps = stepsBlock.steps ?? [];

  return (
    <section
      ref={ref}
      id="how-it-works"
      className="px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow={stepsBlock.eyebrow}
        title={title}
        highlight={highlight}
      />
      <div className="relative mx-auto mt-20 max-w-7xl">
        <div className="absolute inset-x-[12%] top-10 hidden h-0.5 rounded-full bg-border lg:block">
          <motion.div
            style={{ width }}
            className="h-full rounded-full bg-gradient-brand"
          />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = STEP_ICONS[index % STEP_ICONS.length];
            return (
              <Reveal
                key={`${step.title}-${index}`}
                delay={index * 0.12}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 grid size-20 place-items-center rounded-3xl border-4 border-background bg-card shadow-float">
                  <Icon className="size-8 text-primary" />
                  <span className="absolute -top-2 -left-2 grid size-8 place-items-center rounded-full bg-gradient-brand font-en text-sm font-black text-primary-foreground shadow-glow-primary">
                    {index + 1}
                  </span>
                </div>
                <div className="mt-6 rounded-3xl border bg-card/70 p-6 backdrop-blur transition-shadow hover:shadow-float">
                  <h3 className="text-lg font-black">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
