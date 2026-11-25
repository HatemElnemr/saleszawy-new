"use client";

import { CountUp } from "@/components/motion/CountUp.client";
import { Reveal } from "@/components/motion/Reveal.client";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { parseStatMetric } from "@/features/landing/utils/heading";
import type { StatsBlockData } from "@/types/page-block";

export function StatsBand() {
  const { data: statsBlock, isLoading } = usePageBlock<StatsBlockData>(
    "home",
    "stats",
  );

  if (isLoading && !statsBlock) {
    return (
      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto h-44 max-w-7xl animate-pulse rounded-[2.5rem] bg-gradient-brand opacity-70" />
      </section>
    );
  }

  const items = statsBlock?.items ?? [];
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-brand p-px shadow-glow-primary">
        <div className="relative grid grid-cols-2 gap-px overflow-hidden rounded-[calc(2.5rem-1px)] bg-gradient-brand lg:grid-cols-4">
          <div className="absolute inset-0 bg-grid opacity-30 [mask-image:none]" />
          {items.map((stat, index) => {
            const parsed = parseStatMetric(stat.value);
            return (
              <div
                key={`${stat.label}-${index}`}
                className="relative px-6 py-10 text-center text-primary-foreground sm:py-12"
              >
                <div className="text-5xl font-black sm:text-6xl">
                  {parsed.numeric !== null ? (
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
                          <span className="text-3xl">{parsed.unit}</span>
                        </>
                      )}
                    </>
                  ) : (
                    <span>{parsed.raw}</span>
                  )}
                </div>
                <p className="mt-3 text-sm font-bold opacity-90">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
