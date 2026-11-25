"use client";

import { Reveal } from "@/components/motion/Reveal.client";
import { LANDING_LOGOS } from "@/features/landing/data/logos";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import type { PartnersBlockData } from "@/types/page-block";

export function Logos() {
  const { data: partnersBlock, isLoading } =
    usePageBlock<PartnersBlockData>("home", "partners");

  const row = [...LANDING_LOGOS, ...LANDING_LOGOS];

  return (
    <section className="relative border-y bg-card/60 py-14 backdrop-blur">
      <Reveal className="mx-auto max-w-3xl px-4 text-center">
        {isLoading && !partnersBlock ? (
          <div className="mx-auto flex max-w-xl flex-col items-center gap-3">
            <div className="h-4 w-32 animate-pulse rounded-full bg-teal/20" />
            <div className="h-7 w-72 animate-pulse rounded-xl bg-muted" />
            <div className="h-5 w-96 max-w-full animate-pulse rounded-xl bg-muted/70" />
          </div>
        ) : partnersBlock ? (
          <>
            <p className="text-xs font-extrabold tracking-wide text-teal">
              {partnersBlock.eyebrow}
            </p>
            <h2 className="mt-2 text-xl font-black sm:text-2xl">
              {partnersBlock.title}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {partnersBlock.subtitle}
            </p>
          </>
        ) : null}
      </Reveal>
      <div className="mask-fade-x relative mt-10 overflow-hidden">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {[...row, ...row].map((l, idx) => (
            <div
              key={`${l.name}-${idx}`}
              className="flex shrink-0 items-center gap-3 rounded-2xl border bg-card px-6 py-4 text-muted-foreground shadow-card transition-colors hover:text-primary"
            >
              <l.icon className="size-6" strokeWidth={1.8} />
              <span className="text-base font-extrabold">{l.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
