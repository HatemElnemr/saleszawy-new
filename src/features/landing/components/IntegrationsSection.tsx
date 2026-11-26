"use client";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/motion/Reveal.client";
import { SpotlightCard } from "@/components/motion/SpotlightCard.client";
import { LANDING_INTEGRATIONS } from "@/features/landing/data/integrations";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { splitTitleHighlight } from "@/features/landing/utils/heading";
import type { IntegrationsBlockData } from "@/types/page-block";

export function Integrations() {
  const { data: integrationsBlock, isLoading } =
    usePageBlock<IntegrationsBlockData>("home", "integrations");

  const { title, highlight } = splitTitleHighlight(integrationsBlock?.title, 2);

  return (
    <section id="products" className="px-4 py-16 sm:px-6 lg:px-8">
      {isLoading && !integrationsBlock ? (
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
          <div className="h-7 w-40 animate-pulse rounded-full bg-muted" />
          <div className="h-12 w-80 animate-pulse rounded-2xl bg-muted" />
        </div>
      ) : integrationsBlock ? (
        <SectionHeading
          eyebrow={integrationsBlock.eyebrow}
          tone="teal"
          title={title}
          highlight={highlight}
        />
      ) : null}

      <div className="mx-auto mt-10 flex max-w-7xl snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-smooth pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:w-[78vw] [&>*]:max-w-sm [&>*]:shrink-0 [&>*]:snap-start sm:grid sm:grid-cols-1 sm:snap-none sm:overflow-visible sm:pb-0 sm:[&>*]:w-auto sm:[&>*]:max-w-none sm:[&>*]:shrink md:grid-cols-3">
        {LANDING_INTEGRATIONS.map((integration, index) => (
          <Reveal key={integration.title} delay={index * 0.1}>
            <SpotlightCard className="group h-full p-8">
              <div className="flex items-start justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-gradient-brand-soft text-primary ring-1 ring-primary-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <integration.icon className="size-7" />
                </span>
              </div>
              <h3 className="mt-6 text-xl font-black leading-snug">
                {integration.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {integration.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {integration.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border bg-background px-3 py-1 text-xs font-bold text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
