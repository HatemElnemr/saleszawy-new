import { LuMessageCircle, LuShieldCheck, LuSparkles } from "react-icons/lu";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Reveal } from "@/components/motion/Reveal.client";
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/config/site";
import { AboutForm } from "@/features/about/components/AboutForm.client";

export function ContactSection() {
  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border bg-card shadow-float">
        <div className="pointer-events-none absolute -right-28 -top-28 size-80 rounded-full bg-primary-soft blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-28 size-80 rounded-full bg-teal-soft blur-3xl" />

        <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-12">
          <div className="flex flex-col justify-between rounded-3xl border bg-background/75 p-6 backdrop-blur sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Eyebrow tone="teal">تواصل مباشر واستشارة</Eyebrow>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal">
                  <LuSparkles className="size-3.5" />
                  رد سريع خلال دقائق
                </span>
              </div>

              <h2 className="mt-5 text-2xl font-black leading-[1.3] sm:text-3xl">
                محتار أي باقة تناسب فريقك؟{" "}
                <span className="text-gradient-brand">نرشدك خطوة بخطوة</span>
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                احصل على عرض توضيحي مخصص لطبيعة مبيعاتك وفروعك، أو تواصل مع مستشار المبيعات مباشرة عبر الواتساب.
              </p>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center gap-4 rounded-2xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:shadow-float"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-success text-primary-foreground">
                  <LuMessageCircle className="size-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-muted-foreground">
                    محادثة واتساب فورية
                  </span>
                  <span
                    className="block truncate font-en text-lg font-black text-heading"
                    dir="ltr"
                  >
                    {WHATSAPP_DISPLAY}
                  </span>
                </span>
              </a>
            </div>

            <p className="mt-6 flex items-center gap-2 border-t pt-4 text-xs font-semibold text-muted-foreground">
              <LuShieldCheck className="size-4 shrink-0 text-teal" />
              بياناتك آمنة ولن تُشارك مع أي طرف ثالث.
            </p>
          </div>

          <div className="lg:col-span-7">
            <AboutForm message="أرغب في معرفة التفاصيل المناسبة لفريقي في منظومة سيلزواي." />
          </div>
        </div>
      </Reveal>
    </section>
  );
}