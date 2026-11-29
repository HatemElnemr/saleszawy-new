"use client";

import {
  LuArrowLeft,
  LuCheck,
  LuMessageCircle,
  LuRocket,
  LuShieldCheck,
  LuSparkles,
} from "react-icons/lu";
import { Reveal } from "@/components/motion/Reveal.client";
import { AboutForm } from "@/features/about/components/AboutForm.client";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { splitTitleHighlight } from "@/features/landing/utils/heading";
import type { ContactBlockData } from "@/types/page-block";

interface ContactSectionProps {
  source?: "home" | "about";
}

export function ContactSection({ source = "home" }: ContactSectionProps) {
  const { data: contactBlock, isLoading } = usePageBlock<ContactBlockData>(
    "home",
    "contact",
  );

  if (isLoading && !contactBlock) {
    return (
      <section dir="rtl" id="contact" className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto h-88 max-w-6xl animate-pulse rounded-[2.5rem] bg-gradient-brand opacity-75" />
      </section>
    );
  }

  if (!contactBlock) {
    return null;
  }

  const { title, highlight } = splitTitleHighlight(contactBlock.title, 3);

  return (
    <section dir="rtl" id="contact" className="px-4 py-12 sm:px-6 lg:px-8">
      <Reveal className="grain relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-primary-foreground/20 bg-gradient-brand p-7 shadow-glow-primary shadow-[inset_0_1px_1px_rgba(255,255,255,0.28)] sm:p-12 lg:p-16">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
        <div className="pointer-events-none absolute -top-28 right-1/4 size-80 rounded-full bg-primary-foreground/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-10 size-80 rounded-full bg-black/25 blur-3xl" />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="text-center lg:col-span-7 lg:text-right">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-xs font-bold text-primary-foreground shadow-sm backdrop-blur-md">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              <LuSparkles className="size-3.5" />
              {contactBlock.eyebrow}
            </span>

            <h2 className="mt-5 text-3xl leading-[1.2] font-black tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
              {title}{" "}
              {highlight && (
                <span className="relative inline-block">
                  <span className="relative z-10 underline decoration-primary-foreground/40 decoration-wavy decoration-2 underline-offset-8">
                    {highlight}
                  </span>
                </span>
              )}
            </h2>

            <ul className="mx-auto mt-6 flex max-w-xl flex-col gap-3 text-start text-sm font-semibold text-primary-foreground/90 lg:mx-0">
              {contactBlock.points.map((perk, index) => (
                <li key={`${perk}-${index}`} className="flex items-start gap-2.5">
                  <LuCheck className="mt-1 size-4 shrink-0 text-emerald-300" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
              <a
                href={contactBlock.whatsapp_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-primary-foreground px-7 text-base font-extrabold text-primary shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl sm:w-auto"
              >
                <LuRocket className="size-5 transition-transform duration-300 group-hover:rotate-12" />
                <span>{contactBlock.whatsapp_label}</span>
                <LuArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
              </a>

              <span className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-6 text-base font-bold text-primary-foreground backdrop-blur-sm sm:w-auto">
                <LuMessageCircle className="size-5" />
                <span className="font-en" dir="ltr">
                  {contactBlock.whatsapp_number}
                </span>
              </span>
            </div>

            <p className="mx-auto mt-6 flex max-w-xl items-center justify-center gap-2 text-xs font-medium text-primary-foreground/80 lg:mx-0 lg:justify-start">
              <LuShieldCheck className="size-4 shrink-0 text-emerald-300" />
              {contactBlock.privacy_note}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md pt-4 lg:col-span-5">
            <div className="absolute left-4 top-0 z-20 flex -translate-y-1/2 items-center gap-1.5 rounded-full border border-white/30 bg-white/95 px-3.5 py-1 text-xs font-extrabold text-slate-900 shadow-lg">
              <LuSparkles className="size-3.5 text-amber-500" />
              {contactBlock.form_badge}
            </div>
            <div className="relative rounded-3xl border border-primary-foreground/25 bg-primary-foreground/10 p-2 shadow-2xl backdrop-blur-xl">
              <AboutForm
                formTitle={contactBlock.form_title}
                submitLabel={contactBlock.submit_label}
                source={source}
                nameLabel={contactBlock.name_label}
                namePlaceholder={contactBlock.name_placeholder}
                phoneLabel={contactBlock.phone_label}
                phonePlaceholder={contactBlock.phone_placeholder}
                messageLabel={contactBlock.message_label}
                messagePlaceholder={contactBlock.message_placeholder}
                showMessageField
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
