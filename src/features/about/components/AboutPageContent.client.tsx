"use client";

import {
  LuEye,
  LuHeadset,
  LuLock,
  LuMessageCircle,
  LuServerCog,
  LuShieldCheck,
  LuTarget,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Reveal } from "@/components/motion/Reveal.client";
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/config/site";
import { AboutForm } from "@/features/about/components/AboutForm.client";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { splitTitleHighlight } from "@/features/landing/utils/heading";
import type { AboutPageBlockData } from "@/types/page-block";

const HIGHLIGHT_ICONS: Record<string, IconType> = {
  lock: LuLock,
  server: LuServerCog,
  headphones: LuHeadset,
};

export function AboutPageContent() {
  const {
    data: aboutBlock,
    isLoading,
    isError,
    refetch,
  } = usePageBlock<AboutPageBlockData>("about", "about");
  const { title, highlight } = splitTitleHighlight(aboutBlock?.title, 3);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background pt-24 pb-20">
      <div
        aria-hidden
        className="absolute inset-x-0 top-16 -z-10 h-[500px] bg-sky"
      />

      {aboutBlock ? (
        <>
          <section className="px-4 py-12 sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
              <Reveal>
                <Eyebrow>{aboutBlock.eyebrow}</Eyebrow>
                <h1 className="mt-6 text-3xl leading-[1.3] font-black sm:text-4xl md:text-5xl">
                  {title}{" "}
                  {highlight && (
                    <span className="text-gradient-brand">{highlight}</span>
                  )}
                </h1>
                <p className="mt-6 text-base leading-8 text-muted-foreground md:text-lg">
                  {aboutBlock.description}
                </p>
              </Reveal>

              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {aboutBlock.highlights.map((item, index) => {
                  const Icon = HIGHLIGHT_ICONS[item.icon] ?? LuShieldCheck;
                  return (
                    <Reveal
                      key={`${item.title}-${index}`}
                      delay={index * 0.1}
                    >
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

          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="relative overflow-hidden rounded-[2.5rem] border bg-card p-8 shadow-card sm:p-10">
                <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                  <LuTarget className="size-6" />
                </div>
                <h2 className="mb-4 text-2xl font-black">
                  {aboutBlock.mission.title}
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  {aboutBlock.mission.description}
                </p>
              </div>

              <div className="relative overflow-hidden rounded-[2.5rem] border bg-card p-8 shadow-card sm:p-10">
                <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-teal-soft text-teal">
                  <LuEye className="size-6" />
                </div>
                <h2 className="mb-4 text-2xl font-black">
                  {aboutBlock.vision.title}
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  {aboutBlock.vision.description}
                </p>
              </div>
            </div>
          </section>
        </>
      ) : isLoading ? (
        <div
          role="status"
          className="mx-auto grid max-w-7xl gap-6 px-4 py-12 lg:grid-cols-2"
        >
          <div className="space-y-4">
            <div className="h-7 w-48 animate-pulse rounded-full bg-muted" />
            <div className="h-14 w-full animate-pulse rounded-2xl bg-muted" />
            <div className="h-28 w-full animate-pulse rounded-2xl bg-muted/70" />
          </div>
          <div className="grid gap-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-24 animate-pulse rounded-3xl border bg-card/70"
              />
            ))}
          </div>
        </div>
      ) : isError ? (
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <p className="text-muted-foreground">
            تعذر تحميل معلومات سيلزواي حالياً. يرجى المحاولة مرة أخرى.
          </p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-4 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground"
          >
            إعادة المحاولة
          </button>
        </div>
      ) : null}

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border bg-card shadow-float">
          <div className="absolute -top-32 -right-32 size-96 rounded-full bg-primary-soft blur-3xl" />
          <div className="absolute -bottom-32 -left-32 size-96 rounded-full bg-teal-soft blur-3xl" />
          <div className="relative grid grid-cols-1 gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-14 [&>*]:min-w-0">
            <div className="flex flex-col justify-center">
              <Eyebrow tone="teal">فريق الدعم في خدمتك</Eyebrow>
              <h2 className="mt-6 text-3xl leading-[1.3] font-black sm:text-4xl">
                هل لديك أي استفسار أو ترغب في{" "}
                <span className="text-gradient-brand">عرض توضيحي مخصص؟</span>
              </h2>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-8 flex w-fit items-center gap-4 rounded-2xl border bg-background/80 p-4 pe-6 backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-float"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-success text-primary-foreground">
                  <LuMessageCircle className="size-6" />
                </span>
                <span>
                  <span className="block text-xs font-bold text-muted-foreground">
                    محادثة واتساب فورية
                  </span>
                  <span
                    className="block font-en text-lg font-black text-heading"
                    dir="ltr"
                  >
                    {WHATSAPP_DISPLAY}
                  </span>
                </span>
              </a>
              <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <LuShieldCheck className="size-4 text-teal" /> بياناتك آمنة ولن
                تُشارك مع أي طرف.
              </p>
            </div>

            <AboutForm />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
