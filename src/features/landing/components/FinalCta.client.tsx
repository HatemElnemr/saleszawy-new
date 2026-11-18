"use client";

import { motion } from "framer-motion";
import { LuMessageCircle, LuRocket } from "react-icons/lu";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal.client";
import { WHATSAPP_URL } from "@/config/site";

export function FinalCta() {
  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <Reveal className="grain relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-brand px-6 py-12 text-center shadow-glow-primary sm:px-12 sm:py-16">
        <div className="absolute inset-0 bg-grid opacity-25 [mask-image:none]" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
          className="absolute -right-24 -top-24 size-[20rem] rounded-full border border-primary-foreground/15"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 80, ease: "linear" }}
          className="absolute -bottom-32 -left-24 size-[24rem] rounded-full border border-primary-foreground/15"
        />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl text-3xl font-black leading-[1.3] text-primary-foreground sm:text-4xl md:text-5xl">
            جاهز تنقل مبيعاتك لمستوى آخر؟
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-primary-foreground/90 sm:text-lg">
            أنشئ حساب شركتك في أقل من 60 ثانية، وجرّب المنظومة كاملة مجاناً لمدة 3 أيام.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="inverse" className="w-full sm:w-auto">
              <Link href="/register">
                <LuRocket /> ابدأ شركتك مجاناً الآن
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="w-full rounded-full border border-primary-foreground/30 font-bold text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground sm:w-auto"
            >
              <Link href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <LuMessageCircle /> تحدث مع مستشار المبيعات
              </Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
