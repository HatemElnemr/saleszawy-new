"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Reveal } from "@/components/motion/Reveal.client";
import {
  LuMousePointerClick,
  LuNetwork,
  LuPhoneIncoming,
  LuServer,
  LuClock,
  LuShoppingCart,
} from "react-icons/lu";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { splitTitleHighlight } from "@/features/landing/utils/heading";
import type { PbxBlockData } from "@/types/page-block";

const PBX_ICONS = [
  LuNetwork,
  LuMousePointerClick,
  LuServer,
  LuPhoneIncoming,
];

export function Pbx() {
  const { data: pbxBlock, isLoading } = usePageBlock<PbxBlockData>(
    "home",
    "pbx",
  );

  if (isLoading && !pbxBlock) {
    return (
      <section id="pbx" className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto h-96 max-w-7xl animate-pulse rounded-[2.5rem] border bg-card" />
      </section>
    );
  }

  if (!pbxBlock) {
    return null;
  }

  const { title, highlight } = splitTitleHighlight(pbxBlock.title, 2);
  const points = pbxBlock.points ?? [];

  return (
    <section id="pbx" className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border bg-card shadow-float">
        <div className="absolute inset-0 bg-grid opacity-70" />
        <div className="absolute -left-40 -top-40 size-[30rem] rounded-full bg-teal-soft blur-3xl" />
        <div className="relative grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-2 lg:p-12">
          <Reveal>
            <Eyebrow tone="teal">{pbxBlock.eyebrow}</Eyebrow>
            <h2 className="mt-4 text-3xl font-black leading-[1.3] sm:text-4xl">
              {title}{" "}
              {highlight && (
                <span className="text-gradient-brand">{highlight}</span>
              )}
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              {pbxBlock.description}
            </p>
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {points.map((point, index) => {
                const Icon = PBX_ICONS[index % PBX_ICONS.length];
                return (
                  <div
                    key={`${point}-${index}`}
                    className="flex items-center gap-3 rounded-2xl border bg-background/70 p-3.5 backdrop-blur"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-teal-tint text-teal">
                      <Icon className="size-4" />
                    </span>
                    <span className="text-sm font-bold text-heading">
                      {point}
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Incoming call visual */}
          <Reveal delay={0.15} className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 m-auto size-60 rounded-full border border-teal/20" />
            <div className="absolute inset-0 m-auto size-80 rounded-full border border-primary/10" />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative rounded-[2rem] border bg-card p-5 shadow-float"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-extrabold text-teal">
                  <span className="relative flex size-2">
                    <span className="absolute size-full animate-ping-soft rounded-full bg-teal" />
                    <span className="relative size-2 rounded-full bg-teal" />
                  </span>
                  مكالمة واردة · امتداد 204
                </span>
                <span
                  className="font-en text-xs text-muted-foreground"
                  dir="ltr"
                >
                  +966 5• ••• 4821
                </span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div className="relative">
                  <span className="absolute inset-0 animate-ping-soft rounded-2xl bg-primary/30" />
                  <span className="relative grid size-14 place-items-center rounded-2xl bg-gradient-brand text-xl font-black text-primary-foreground">
                    ع
                  </span>
                </div>
                <div>
                  <p className="text-base font-black text-heading">
                    م. عبدالله القحطاني
                  </p>
                  <p className="text-xs text-muted-foreground">
                    شركة الأفق للتقنية
                  </p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-2 text-center min-[360px]:grid-cols-3">
                {[
                  { i: LuShoppingCart, l: "صفقة مفتوحة", v: "45,000" },
                  { i: LuClock, l: "آخر تواصل", v: "أمس" },
                  { i: LuPhoneIncoming, l: "المسؤول", v: "أحمد" },
                ].map((s, k) => (
                  <motion.div
                    key={s.l}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.3 + k * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="rounded-xl bg-muted p-2.5"
                  >
                    <s.i className="mx-auto size-3.5 text-primary" />
                    <p className="mt-1 text-xs font-bold text-muted-foreground md:text-[10px]">
                      {s.l}
                    </p>
                    <p className="text-xs font-black text-heading">{s.v}</p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-3 rounded-xl border border-primary-soft bg-primary-tint p-2.5 text-xs leading-5 text-heading">
                <b className="text-primary">آخر محادثة:</b> هل العرض يشمل الربط
                مع نظام المحاسبة؟
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
