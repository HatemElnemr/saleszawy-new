"use client";

import { LuHeadset, LuLock, LuServerCog } from "react-icons/lu";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Reveal } from "@/components/motion/Reveal.client";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { splitTitleHighlight } from "@/features/landing/utils/heading";
import type { AboutBlockData } from "@/types/page-block";

const ABOUT_ICONS = [LuLock, LuServerCog, LuHeadset];

export function AboutSection() {
  const { data: aboutBlock, isLoading } = usePageBlock<AboutBlockData>(
    "home",
    "about",
  );

  if (isLoading && !aboutBlock) {
    return (
      <section id="about" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="h-7 w-40 animate-pulse rounded-full bg-muted" />
            <div className="h-14 w-96 max-w-full animate-pulse rounded-2xl bg-muted" />
            <div className="h-24 w-full animate-pulse rounded-2xl bg-muted/70" />
          </div>
          <div className="grid gap-4">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="h-24 animate-pulse rounded-3xl border bg-card/70"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!aboutBlock) {
    return null;
  }

  const { title, highlight } = splitTitleHighlight(aboutBlock.title, 2);
  const highlights = aboutBlock.highlights ?? [];

  return (
    <section id="about" className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>{aboutBlock.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-3xl font-black leading-[1.3] sm:text-4xl md:text-5xl">
            {title}{" "}
            {highlight && (
              <span className="text-gradient-brand">{highlight}</span>
            )}
          </h2>
          <p className="mt-6 text-base leading-8 text-muted-foreground md:text-lg">
            {aboutBlock.description}
          </p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {highlights.map((item, index) => {
            const Icon = ABOUT_ICONS[index % ABOUT_ICONS.length];
            return (
              <Reveal key={`${item.title}-${index}`} delay={index * 0.1}>
                <div className="flex items-center gap-5 rounded-3xl border bg-card p-6 shadow-card transition-all hover:-translate-x-1 hover:shadow-float">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground shadow-glow-primary">
                    <Icon className="size-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-black">{item.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
