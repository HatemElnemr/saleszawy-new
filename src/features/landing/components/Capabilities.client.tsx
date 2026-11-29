"use client";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { LuArrowLeft, LuCheck, LuSearch, LuSparkles } from "react-icons/lu";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { Reveal, ease } from "@/components/motion/Reveal.client";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { splitTitleHighlight } from "@/features/landing/utils/heading";
import type { BlockCta, FeaturesExplorerBlockData } from "@/types/page-block";
import {
  FEATURE_ICONS,
  FEATURE_ICON_FALLBACK,
} from "@/features/features/data/feature-icons";
import type { FeatureCategoryDto, FeatureDto } from "@/features/features/types";

const pad = (n: number) => String(n).padStart(2, "0");
const EMPTY_FEATURES: FeatureDto[] = [];
const EMPTY_CATEGORIES: FeatureCategoryDto[] = [];

export function Capabilities() {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState("");
  const {
    data: explorerBlock,
    isLoading: blockLoading,
    isError: blockError,
    refetch,
  } = usePageBlock<FeaturesExplorerBlockData>("home", "features_explorer");
  const categories = explorerBlock?.categories ?? EMPTY_CATEGORIES;
  const features = explorerBlock?.items ?? EMPTY_FEATURES;
  const selectedCategory = categories.some((category) => category.slug === cat)
    ? cat
    : "all";

  const { title: explorerTitle, highlight: explorerHighlight } =
    splitTitleHighlight(explorerBlock?.title);

  const list = useMemo(() => {
    const term = q.trim();
    return features.filter(
      (feature) =>
        (selectedCategory === "all" ||
          feature.category.slug === selectedCategory) &&
        (!term ||
          [
            feature.title,
            feature.summary ?? "",
            feature.badge ?? "",
            feature.description,
            ...feature.points,
          ].some((value) => value.includes(term))),
    );
  }, [features, q, selectedCategory]);

  const active = list.find((feature) => feature.slug === open) ?? list[0];
  const activeIndex = active
    ? features.findIndex((feature) => feature.slug === active.slug) + 1
    : 0;

  const pickCat = (categorySlug: string) => {
    setCat(categorySlug);
    const first = features.find(
      (feature) =>
        categorySlug === "all" || feature.category.slug === categorySlug,
    );
    if (first) setOpen(first.slug);
  };

  return (
    <section id="capabilities" className="relative px-4 py-16 sm:px-6 lg:px-8">
      <div
        aria-hidden
        className="absolute inset-x-0 top-24 -z-10 mx-auto h-125 max-w-5xl rounded-full bg-gradient-brand-soft opacity-70 blur-3xl"
      />
      {explorerBlock ? (
        <SectionHeading
          eyebrow={explorerBlock.eyebrow}
          title={explorerTitle}
          highlight={explorerHighlight}
          subtitle={explorerBlock.subtitle}
        />
      ) : (
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
          <div className="h-7 w-36 animate-pulse rounded-full bg-muted" />
          <div className="h-12 w-80 animate-pulse rounded-2xl bg-muted" />
          <div className="h-8 w-full max-w-xl animate-pulse rounded-xl bg-muted/70" />
        </div>
      )}

      {blockLoading && !explorerBlock ? (
        <div className="mx-auto mt-12 max-w-3xl animate-pulse rounded-2xl bg-muted/60 p-8 text-center text-sm text-muted-foreground">
          جاري تحميل الإمكانيات...
        </div>
      ) : null}

      {blockError && !explorerBlock ? (
        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-dashed p-8 text-center">
          <p className="text-sm text-muted-foreground">
            تعذر تحميل الإمكانيات حالياً. يرجى المحاولة مرة أخرى.
          </p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-4 rounded-full bg-primary px-5 py-2 text-sm font-bold text-primary-foreground"
          >
            إعادة المحاولة
          </button>
        </div>
      ) : null}

      {explorerBlock ? (
        <>
          <Reveal className="mx-auto mt-8 flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
            <LayoutGroup id="cap-cats">
              <div
                role="tablist"
                className="flex max-w-full flex-wrap justify-center gap-1.5 rounded-full border bg-card/80 p-1.5 shadow-card backdrop-blur"
              >
                {[
                  { slug: "all", name: "الكل", count: features.length },
                  ...categories.map((category) => ({
                    slug: category.slug,
                    name: category.name,
                    count: category.features_count,
                  })),
                ].map((category) => {
                  const on = selectedCategory === category.slug;
                  return (
                    <button
                      key={category.slug}
                      role="tab"
                      aria-selected={on}
                      onClick={() => pickCat(category.slug)}
                      className={cn(
                        "relative cursor-pointer rounded-full px-4 py-2 text-sm font-extrabold transition-colors",
                        on
                          ? "text-primary-foreground"
                          : "text-muted-foreground hover:text-heading",
                      )}
                    >
                      {on && (
                        <motion.span
                          layoutId="cap-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-gradient-brand shadow-glow-primary"
                        />
                      )}
                      <span className="relative">{category.name}</span>
                      <span
                        className={cn(
                          "relative ms-1.5 font-en text-xs",
                          on ? "opacity-80" : "opacity-60",
                        )}
                      >
                        {category.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
            <label className="relative w-full md:w-72">
              <LuSearch className="pointer-events-none absolute inset-s-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(event) => setQ(event.target.value)}
                placeholder="ابحث عن قدرة… مثل: واتساب"
                aria-label="ابحث في القدرات"
                className="h-12 w-full rounded-full border bg-card ps-11 pe-4 text-sm font-semibold shadow-card outline-none transition focus:border-primary-soft focus:ring-4 focus:ring-primary-soft/60"
              />
            </label>
          </Reveal>

          <div className="mx-auto mt-8 grid max-w-7xl items-start gap-8 lg:grid-cols-[1.15fr_1fr]">
            <div>
              {list.length === 0 ? (
                <div className="rounded-3xl border border-dashed bg-card/60 p-12 text-center text-muted-foreground">
                  لا توجد نتائج لـ &quot;
                  <span className="font-bold text-heading">{q}</span>&quot; —
                  جرّب كلمة أخرى.
                </div>
              ) : (
                <Accordion
                  type="single"
                  collapsible
                  value={active?.slug ?? ""}
                  onValueChange={(value) => value && setOpen(value)}
                  className="flex flex-col gap-3"
                >
                  <AnimatePresence initial={false} mode="popLayout">
                    {list.map((feature) => {
                      const Icon =
                        FEATURE_ICONS[feature.icon] ?? FEATURE_ICON_FALLBACK;
                      const index =
                        features.findIndex(
                          (item) => item.slug === feature.slug,
                        ) + 1;
                      const tagline = feature.summary ?? feature.badge;
                      const flow = feature.how_it_works.map(
                        (step) => step.title,
                      );

                      return (
                        <motion.div
                          key={feature.slug}
                          layout
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.97 }}
                          transition={{ duration: 0.4, ease }}
                        >
                          <AccordionItem
                            value={feature.slug}
                            className="group overflow-hidden rounded-2xl border bg-card px-4 shadow-card transition-all duration-300 hover:border-primary-soft data-[state=open]:border-primary-soft data-[state=open]:shadow-float sm:px-5"
                          >
                            <AccordionTrigger className="gap-4 py-4 text-start hover:no-underline">
                              <span className="flex min-w-0 flex-1 items-center gap-4">
                                <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-tint text-primary transition-all duration-300 group-data-[state=open]:bg-gradient-brand group-data-[state=open]:text-primary-foreground group-data-[state=open]:shadow-glow-primary">
                                  <Icon className="size-5" />
                                </span>
                                <span className="flex min-w-0 flex-col gap-1">
                                  <span className="flex flex-wrap items-center gap-2">
                                    <span className="font-en text-xs font-bold text-muted-foreground">
                                      {pad(index)}
                                    </span>
                                    <span className="text-base font-black text-heading sm:text-lg">
                                      {feature.title}
                                    </span>
                                  </span>
                                  {tagline && (
                                    <span className="text-sm font-semibold text-muted-foreground">
                                      {tagline}
                                    </span>
                                  )}
                                </span>
                              </span>
                              <span className="hidden shrink-0 rounded-full bg-teal-tint px-2.5 py-1 text-xs font-bold text-teal sm:inline md:text-[11px]">
                                {feature.category.name}
                              </span>
                            </AccordionTrigger>
                            <AccordionContent className="pb-5">
                              <div className="border-t pt-5">
                                <p className="text-[15px] leading-8 text-muted-foreground">
                                  {feature.description}
                                </p>
                                {feature.points.length > 0 && (
                                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                                    {feature.points.map((point, index) => (
                                      <motion.li
                                        key={point}
                                        initial={{ opacity: 0, x: 12 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                          delay: 0.08 * index,
                                          duration: 0.4,
                                          ease,
                                        }}
                                        className="flex items-start gap-2.5 rounded-xl bg-background px-3 py-2.5 text-sm font-bold text-heading"
                                      >
                                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-teal text-teal-foreground">
                                          <LuCheck
                                            className="size-3"
                                            strokeWidth={3}
                                          />
                                        </span>
                                        {point}
                                      </motion.li>
                                    ))}
                                  </ul>
                                )}
                                {flow.length > 0 && (
                                  <div className="mt-4 flex flex-wrap items-center gap-2 lg:hidden">
                                    {flow.map((step, index) => (
                                      <span
                                        key={step}
                                        className="flex items-center gap-2 text-xs font-bold text-primary"
                                      >
                                        <span className="rounded-full bg-primary-tint px-3 py-1.5">
                                          {step}
                                        </span>
                                        {index < flow.length - 1 && (
                                          <LuArrowLeft className="size-3.5 text-muted-foreground" />
                                        )}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </Accordion>
              )}
            </div>

            <div className="hidden lg:sticky lg:top-28 lg:block">
              <AnimatePresence mode="wait">
                {active && (
                  <Preview
                    key={active.slug}
                    feature={active}
                    index={activeIndex}
                    total={features.length}
                    cta={explorerBlock?.cta}
                  />
                )}
              </AnimatePresence>
            </div>
          </div>
        </>
      ) : null}
    </section>
  );
}

function Preview({
  feature,
  index,
  total,
  cta,
}: {
  feature: FeatureDto;
  index: number;
  total: number;
  cta?: BlockCta;
}) {
  const Icon = FEATURE_ICONS[feature.icon] ?? FEATURE_ICON_FALLBACK;
  const flow = feature.how_it_works.map((step) => step.title);
  const ctaLabel = feature.cta.label || cta?.label;
  const ctaUrl = "https://saleszawy.com/register-company";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
      transition={{ duration: 0.45, ease }}
      className="beam-border relative overflow-hidden rounded-[2rem] border bg-card p-8 shadow-float"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-grid opacity-60 mask-fade-b"
      />
      <div
        aria-hidden
        className="absolute -top-24 -left-24 size-72 rounded-full bg-teal-soft blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-24 -right-24 size-72 rounded-full bg-primary-soft blur-3xl"
      />

      <div className="relative flex items-center justify-between">
        <span className="rounded-full bg-teal-tint px-3 py-1 text-xs font-bold text-teal">
          {feature.category.name}
        </span>
        <span className="font-en text-sm font-bold text-muted-foreground">
          <span className="text-heading">{pad(index)}</span> / {pad(total)}
        </span>
      </div>

      <div className="relative mx-auto my-8 grid size-44 place-items-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border border-dashed border-primary-soft"
        >
          <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-teal" />
          <span className="absolute top-1/2 -right-1 size-2 -translate-y-1/2 rounded-full bg-primary" />
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          className="absolute inset-5 rounded-full border border-teal-soft"
        >
          <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-primary-light" />
        </motion.div>
        <motion.span
          animate={{ scale: [1, 1.5], opacity: [0.45, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
          className="absolute size-24 rounded-3xl bg-primary-soft"
        />
        <motion.div
          initial={{ scale: 0.6, rotate: -12 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 14 }}
          className="relative grid size-24 place-items-center rounded-3xl bg-gradient-brand text-primary-foreground shadow-glow-primary"
        >
          <Icon className="size-11" strokeWidth={1.8} />
        </motion.div>
      </div>

      <div className="relative text-center">
        <h3 className="text-2xl font-black leading-snug">{feature.title}</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">
          {feature.description}
        </p>
      </div>

      <div className="relative mt-8 rounded-2xl border bg-background/80 p-5 backdrop-blur">
        <p className="flex items-center gap-2 text-xs font-extrabold text-muted-foreground">
          <LuSparkles className="size-3.5 text-teal" /> كيف تعمل
        </p>
        <div className="mt-4 flex items-center">
          {flow.map((step, i) => (
            <div
              key={`${step}-${i}`}
              className="flex flex-1 items-center last:flex-none"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.25 + i * 0.35,
                  type: "spring",
                  stiffness: 300,
                  damping: 18,
                }}
                className="flex flex-col items-center gap-2"
              >
                <span
                  className={cn(
                    "grid size-10 place-items-center rounded-full font-en text-sm font-black",
                    i === flow.length - 1
                      ? "bg-teal text-teal-foreground shadow-glow-teal"
                      : "border bg-card text-primary",
                  )}
                >
                  {i === flow.length - 1 ? (
                    <LuCheck className="size-4" strokeWidth={3} />
                  ) : (
                    i + 1
                  )}
                </span>
                <span className="whitespace-nowrap text-xs font-bold text-heading">
                  {step}
                </span>
              </motion.div>
              {i < flow.length - 1 && (
                <div className="relative mx-2 mb-6 h-0.5 flex-1 overflow-hidden rounded-full bg-border">
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.4 + i * 0.35, duration: 0.5, ease }}
                    className="absolute inset-0 origin-right bg-gradient-brand"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {ctaLabel && (
        <Link
          href={ctaUrl}
          className="group relative mt-6 flex items-center justify-center gap-2 text-sm font-extrabold text-primary"
        >
          {ctaLabel}{" "}
          <LuArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
        </Link>
      )}
    </motion.div>
  );
}
