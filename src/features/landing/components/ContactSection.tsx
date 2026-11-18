import { LuMessageCircle, LuShieldCheck } from "react-icons/lu";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Reveal } from "@/components/motion/Reveal.client";
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/config/site";
import { AboutForm } from "@/features/about/components/AboutForm.client";

export function ContactSection() {
  return (
    <section id="contact" className="px-4 py-24 sm:px-6 lg:px-8">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border bg-card shadow-float">
        <div className="absolute -right-32 -top-32 size-96 rounded-full bg-primary-soft blur-3xl" />
        <div className="absolute -bottom-32 -left-32 size-96 rounded-full bg-teal-soft blur-3xl" />
        <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-14">
          <div className="flex flex-col justify-center">
            <Eyebrow tone="teal">فريق الدعم في خدمتك</Eyebrow>
            <h2 className="mt-6 text-3xl font-black leading-[1.3] sm:text-4xl">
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
          <AboutForm message="أود الاستفسار عن باقات وخدمات المنظومة." />
        </div>
      </Reveal>
    </section>
  );
}
