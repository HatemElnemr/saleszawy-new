import {
  LuArrowUpLeft,
  LuCircleCheck,
  LuMessageCircle,
  LuShieldCheck,
  LuSparkles,
} from "react-icons/lu";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Reveal } from "@/components/motion/Reveal.client";
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/config/site";
import { AboutForm } from "@/features/about/components/AboutForm.client";

const CONSULTATION_PERKS = [
  "عرض توضيحي مخصص لطبيعة نشاطك وفروعك",
  "ترشيح الباقة الأنسب لحجم فريق المبيعات",
  "إجابة فورية حول الربط والعمولات والذكاء الاصطناعي",
];

export function ContactSection() {
  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-border bg-card shadow-float">
        {/* Top subtle edge sheen */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

        {/* Ambient light-mode glows using repo tokens */}
        <div className="pointer-events-none absolute -right-28 -top-28 size-80 rounded-full bg-primary-soft/80 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-28 size-80 rounded-full bg-teal-soft/85 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-lines opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_85%)]" />

        <div className="relative z-10 grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-stretch lg:gap-10 lg:p-12">
          {/* Consultation & WhatsApp guidance card */}
          <div className="flex flex-col justify-between rounded-3xl border border-border/90 bg-background/90 p-6 shadow-card backdrop-blur-md sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Eyebrow tone="teal">تواصل مباشر واستشارة</Eyebrow>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/25 bg-teal-soft px-3 py-1 text-xs font-bold text-teal">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-teal" />
                  </span>
                  <LuSparkles className="size-3.5" />
                  رد سريع خلال دقائق
                </span>
              </div>

              <h2 className="mt-5 text-2xl font-black leading-[1.28] tracking-tight text-heading sm:text-3xl">
                محتار أي باقة تناسب فريقك؟{" "}
                <span className="text-gradient-brand">نرشدك خطوة بخطوة</span>
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                احصل على عرض توضيحي مخصص لطبيعة مبيعاتك وفروعك، أو تواصل مع مستشار المبيعات مباشرة عبر الواتساب.
              </p>

              {/* Quick value checklist */}
              <ul className="mt-5 space-y-2.5 border-t border-border/70 pt-5">
                {CONSULTATION_PERKS.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-start gap-2.5 text-xs font-semibold leading-6 text-heading/90 sm:text-sm"
                  >
                    <LuCircleCheck className="mt-1 size-4 shrink-0 text-teal" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              {/* WhatsApp instant action card */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 flex w-full items-center gap-3.5 rounded-2xl border border-border bg-card p-4 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-teal/45 hover:shadow-float"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-success text-primary-foreground shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <LuMessageCircle className="size-6" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-muted-foreground">
                    محادثة واتساب فورية
                  </span>
                  <span
                    className="mt-0.5 block truncate font-en text-base font-black text-heading sm:text-lg"
                    dir="ltr"
                  >
                    {WHATSAPP_DISPLAY}
                  </span>
                </span>

                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border/80 bg-background text-muted-foreground transition-all duration-300 group-hover:border-teal/40 group-hover:bg-teal-soft group-hover:text-teal">
                  <LuArrowUpLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </div>

            <p className="mt-6 flex items-center gap-2 border-t border-border pt-4 text-xs font-semibold text-muted-foreground">
              <LuShieldCheck className="size-4 shrink-0 text-teal" />
              بياناتك آمنة ولن تُشارك مع أي طرف ثالث.
            </p>
          </div>

          {/* Lead form card */}
          <div className="relative flex flex-col justify-center overflow-hidden rounded-3xl border border-border/90 bg-background/70 p-2 shadow-card backdrop-blur-sm sm:p-3 lg:col-span-7">
            <div className="pointer-events-none absolute inset-x-8 top-0 h-0.5 rounded-full bg-gradient-brand opacity-70" />
            <AboutForm message="أرغب في معرفة التفاصيل المناسبة لفريقي في منظومة سيلزواي." />
          </div>
        </div>
      </Reveal>
    </section>
  );
}