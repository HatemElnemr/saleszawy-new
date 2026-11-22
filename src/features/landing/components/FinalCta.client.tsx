"use client";

import { LuCheck, LuMessageCircle, LuRocket } from "react-icons/lu";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal.client";
import { WHATSAPP_URL } from "@/config/site";

export function FinalCta() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <Reveal className="grain relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-brand px-6 py-12 text-center shadow-glow-primary sm:px-12 sm:py-14">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-20 [mask-image:none]" />

        <div className="relative mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-3.5 py-1 text-xs font-bold text-primary-foreground">
            <LuCheck className="size-3.5" />
            تجربة مجانية 3 أيام · بدون بطاقة ائتمان
          </span>

          <h2 className="mt-4 text-3xl font-black leading-[1.25] text-primary-foreground sm:text-4xl lg:text-5xl">
            جاهز تنقل مبيعاتك لمستوى آخر؟
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-primary-foreground/90 sm:text-lg">
            أنشئ حساب شركتك في أقل من 60 ثانية، واجمع الواتساب، والعمولات، وSoli AI في منصة واحدة.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              variant="inverse"
              className="w-full font-bold sm:w-auto"
            >
              <Link href="/register">
                <LuRocket />
                ابدأ شركتك مجاناً الآن
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="ghost"
              className="w-full rounded-full border border-primary-foreground/30 font-bold text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground sm:w-auto"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <LuMessageCircle />
                تحدث مع مستشار المبيعات
              </a>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}