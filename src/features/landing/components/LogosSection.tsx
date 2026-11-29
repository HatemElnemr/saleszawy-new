"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal.client";
import { LANDING_LOGOS } from "@/features/landing/data/logos";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import type { PartnersBlockData } from "@/types/page-block";
import { axiosInstance } from "@/lib/api/axios.client";
import * as Tooltip from "@radix-ui/react-tooltip";
import { LuBuilding2 } from "react-icons/lu";
import type { IconType } from "react-icons";

type LogoItem = {
  id: number | string;
  name: string;
  url: string | null;
  logo: string | null;
  icon: IconType;
};

function LogoPill({
  logo,
  isAccessible,
}: {
  logo: LogoItem;
  isAccessible: boolean;
}) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        {logo.url ? (
          <a
            href={logo.url}
            target="_blank"
            rel="noreferrer"
            aria-label={logo.name}
            aria-hidden={!isAccessible}
            tabIndex={isAccessible ? 0 : -1}
            className="flex shrink-0 cursor-help items-center gap-3 rounded-2xl border bg-card px-6 py-4 text-muted-foreground shadow-card transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <LogoContent logo={logo} />
          </a>
        ) : (
          <div
            role="img"
            tabIndex={isAccessible ? 0 : -1}
            aria-label={logo.name}
            aria-hidden={!isAccessible}
            className="flex shrink-0 cursor-help items-center gap-3 rounded-2xl border bg-card px-6 py-4 text-muted-foreground shadow-card transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <LogoContent logo={logo} />
          </div>
        )}
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content
          side="top"
          sideOffset={8}
          className="z-50 rounded-lg border bg-popover px-3 py-1.5 text-sm font-bold text-popover-foreground shadow-md"
        >
          {logo.name}
          <Tooltip.Arrow className="fill-popover" />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

function LogoContent({ logo }: { logo: LogoItem }) {
  const Icon = logo.icon;
  const logoSrc = logo.logo
    ? new URL(logo.logo, axiosInstance.defaults.baseURL).toString()
    : null;

  return (
    <>
      {logoSrc ? (
        <Image
          src={logoSrc}
          alt=""
          width={32}
          height={32}
          sizes="32px"
          loading="lazy"
          className="size-8 shrink-0 object-contain"
        />
      ) : (
        <Icon className="size-6 shrink-0" strokeWidth={1.8} />
      )}
      <span className="whitespace-nowrap text-base font-extrabold tracking-wide text-heading">
        {logo.name}
      </span>
    </>
  );
}

export function Logos() {
  const { data: partnersBlock, isLoading } = usePageBlock<PartnersBlockData>(
    "home",
    "partners",
  );

  const logoItems: LogoItem[] = (partnersBlock?.items ?? []).map(
    (item, index) => ({
      ...item,
      icon: LANDING_LOGOS[index % LANDING_LOGOS.length]?.icon ?? LuBuilding2,
    }),
  );
  const repeatedLogos = [...logoItems, ...logoItems];

  return (
    <section className="relative border-y bg-card/60 py-10 backdrop-blur">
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

      <Tooltip.Provider>
        <div
          dir="ltr"
          className="mask-fade-x relative mt-8 overflow-hidden select-none"
        >
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            <div className="flex shrink-0 items-center gap-4 pe-4">
              {repeatedLogos.map((logo, idx) => (
                <LogoPill
                  key={`track-a-${logo.id}-${idx}`}
                  logo={logo}
                  isAccessible={idx < logoItems.length}
                />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-4 pe-4"
            >
              {repeatedLogos.map((logo, idx) => (
                <LogoPill
                  key={`track-b-${logo.id}-${idx}`}
                  logo={logo}
                  isAccessible={false}
                />
              ))}
            </div>
          </div>
        </div>
      </Tooltip.Provider>
    </section>
  );
}
