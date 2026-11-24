"use client";

import {
  LuArrowLeft,
  LuBot,
  LuCheck,
  LuCoins,
  LuMessageCircle,
  LuRocket,
  LuSparkles,
} from "react-icons/lu";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal.client";
import { WHATSAPP_URL } from "@/config/site";

export function FinalCta() {
  return (
    <section dir="rtl" className="px-4 py-14 sm:px-6 lg:px-8">
      <Reveal className="grain relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-primary-foreground/20 bg-gradient-brand p-7 shadow-glow-primary shadow-[inset_0_1px_1px_rgba(255,255,255,0.28)] sm:p-12 lg:p-16">
        {/* Background Grid with Radial Fade */}
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

        {/* Dual Ambient Glow Orbs */}
        <div className="pointer-events-none absolute -top-28 right-1/4 size-80 rounded-full bg-primary-foreground/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-10 size-80 rounded-full bg-black/25 blur-3xl" />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Right Column: Main Copy & CTAs */}
          <div className="text-center lg:col-span-7 lg:text-right">
            {/* Live Pill Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-xs font-bold text-primary-foreground shadow-sm backdrop-blur-md">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              تجربة مجانية 3 أيام · بدون بطاقة ائتمان
            </span>

            <h2 className="mt-5 text-3xl font-black leading-[1.2] tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
              جاهز تنقل مبيعاتك{" "}
              <span className="relative inline-block">
                <span className="relative z-10 underline decoration-primary-foreground/40 decoration-wavy decoration-2 underline-offset-8">
                  لمستوى آخر؟
                </span>
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/90 sm:text-lg lg:mx-0">
              أنشئ حساب شركتك في أقل من{" "}
              <strong className="font-extrabold text-primary-foreground">
                60 ثانية
              </strong>
              ، واجمع محادثات الواتساب، حساب العمولات، وذكاء{" "}
              <span className="rounded-md bg-primary-foreground/15 px-1.5 py-0.5 font-bold">
                Soli AI
              </span>{" "}
              في منصة واحدة متكاملة.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
              <Button
                asChild
                size="lg"
                variant="inverse"
                className="group h-13 w-full rounded-full px-7 text-base font-extrabold shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl sm:w-auto"
              >
                <Link href="/register" className="flex items-center gap-2">
                  <LuRocket className="size-5 transition-transform duration-300 group-hover:rotate-12" />
                  <span>ابدأ شركتك مجاناً الآن</span>
                  <LuArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="ghost"
                className="h-13 w-full rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-6 text-base font-bold text-primary-foreground backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-foreground/50 hover:bg-primary-foreground/20 hover:text-primary-foreground sm:w-auto"
              >
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <LuMessageCircle className="size-5" />
                  <span>تحدث مع مستشار المبيعات</span>
                </a>
              </Button>
            </div>

            {/* Micro Trust Indicators */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-primary-foreground/80 lg:justify-start">
              <span className="flex items-center gap-1.5">
                <LuCheck className="size-4 text-emerald-300" />
                إعداد فوري بدون تعقيد
              </span>
              <span className="flex items-center gap-1.5">
                <LuCheck className="size-4 text-emerald-300" />
                إلغاء في أي وقت بضغطة زر
              </span>
            </div>
          </div>

          {/* Left Column: Floating Glassmorphic Feature Preview Card */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5">
            {/* Decorative floating badge */}
            <div className="absolute -top-4 left-4 z-20 flex items-center gap-1.5 rounded-full border border-white/30 bg-white/95 px-3.5 py-1 text-xs font-extrabold text-slate-900 shadow-lg">
              <LuSparkles className="size-3.5 text-amber-500" />
              توفير +15 ساعة أسبوعياً
            </div>

            <div className="relative space-y-3 rounded-3xl border border-primary-foreground/25 bg-primary-foreground/10 p-5 text-right shadow-2xl backdrop-blur-xl transition-transform duration-500 hover:scale-[1.02]">
              {/* Card Item 1: WhatsApp */}
              <div className="flex items-center gap-3.5 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-200">
                  <LuMessageCircle className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-primary-foreground">
                    ربط واتساب موحّد للفريق
                  </p>
                  <p className="truncate text-xs text-primary-foreground/75">
                    توزيع تلقائي للمحادثات ومتابعة لحظية
                  </p>
                </div>
                <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
                  متصل
                </span>
              </div>

              {/* Card Item 2: Soli AI */}
              <div className="flex items-center gap-3.5 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-300/20 text-amber-200">
                  <LuBot className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-primary-foreground">
                    مساعد Soli AI الذكي
                  </p>
                  <p className="truncate text-xs text-primary-foreground/75">
                    تحليل المحادثات واقتراح أفضل ردود البيع
                  </p>
                </div>
                <span className="rounded-full bg-amber-300/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
                  نشط
                </span>
              </div>

              {/* Card Item 3: Commissions */}
              <div className="flex items-center gap-3.5 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sky-300/20 text-sky-200">
                  <LuCoins className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-primary-foreground">
                    حساب العمولات تلقائياً
                  </p>
                  <p className="truncate text-xs text-primary-foreground/75">
                    تقارير شفافة لكل موظف مبيعات بدقة 100%
                  </p>
                </div>
                <span className="text-xs font-extrabold text-primary-foreground">
                  +24%
                </span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}