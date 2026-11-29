"use client";
import { motion } from "framer-motion";
import { MockFrame } from "react-mockframe";
import "react-mockframe/styles/mockframe.css";
import type { ReactNode } from "react";
import {
  LuArrowLeft,
  LuBookOpen,
  LuCalendarCheck,
  LuCheck,
  LuFileSpreadsheet,
  LuInbox,
  LuMessageCircle,
  LuMessageSquareText,
  LuPhone,
  LuPhoneOff,
  LuSearch,
  LuSend,
  LuSparkles,
  LuStar,
  LuTicket,
  LuWebhook,
} from "react-icons/lu";
import { cn } from "@/lib/utils";
import { Reveal, ease } from "@/components/motion/Reveal.client";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SpotlightCard } from "@/components/motion/SpotlightCard.client";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { splitTitleHighlight } from "@/features/landing/utils/heading";
import type { ShowcaseBlockData } from "@/types/page-block";
import {
  FEATURE_AI_SOURCES,
  FEATURE_BOOKING_SLOTS,
  FEATURE_INBOX_ROWS,
  FEATURE_INTEGRATIONS,
  FEATURE_PIPELINE_STAGES,
} from "@/features/landing/data/mock";

function Feature({
  visual,
  title,
  desc,
  bullets,
  className,
  icon: Icon,
}: {
  visual: ReactNode;
  title: string;
  desc: string;
  bullets: string[];
  className?: string;
  icon: typeof LuInbox;
}) {
  return (
    <SpotlightCard
      className={cn("group flex flex-col overflow-hidden p-2", className)}
    >
      <div className="relative h-60 overflow-hidden rounded-[1.25rem] border bg-gradient-brand-soft p-5">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="relative h-full">{visual}</div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-primary-tint text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Icon className="size-4.5" />
          </span>
          <h3 className="text-lg font-black">{title}</h3>
        </div>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">{desc}</p>
        <ul className="mt-4 flex flex-col gap-2">
          {bullets.map((b) => (
            <li
              key={b}
              className="flex items-center gap-2 text-[13px] font-semibold text-foreground"
            >
              <LuCheck
                className="size-3.5 shrink-0 text-success"
                strokeWidth={3}
              />{" "}
              {b}
            </li>
          ))}
        </ul>
      </div>
    </SpotlightCard>
  );
}

const inView = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

function InboxVisual() {
  const rows = FEATURE_INBOX_ROWS;
  return (
    <div className="mx-auto flex h-full max-w-xl flex-col gap-2 rounded-2xl border bg-card p-3 shadow-card">
      <div className="flex items-center justify-between px-1 pb-1">
        <span className="flex items-center gap-1.5 text-xs font-extrabold text-heading">
          <LuInbox className="size-3.5" /> صندوق الوارد
        </span>
        <LuSearch className="size-3.5 text-muted-foreground" />
      </div>
      {rows.map((r, i) => (
        <motion.div
          key={r.n}
          {...inView}
          transition={{ delay: i * 0.12, ease }}
          className={cn(
            "flex items-center gap-2.5 rounded-xl p-2",
            i === 0 && "bg-primary-tint",
          )}
        >
          <span className="relative grid size-8 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            {r.n[0]}
            <span className="absolute -bottom-0.5 -left-0.5 size-3 rounded-full border-2 border-card bg-success" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-heading">{r.n}</p>
            <p className="truncate text-xs text-muted-foreground md:text-[11px]">
              {r.m}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="font-en text-[10px] text-muted-foreground">
              {r.t}
            </span>
            {r.tag && (
              <span className="rounded-full bg-teal px-1.5 py-0.5 text-xs font-bold text-teal-foreground md:text-[9px]">
                {r.tag}
              </span>
            )}
          </div>
        </motion.div>
      ))}
      <div className="mt-auto flex items-center justify-between rounded-xl border border-dashed bg-background px-3 py-2 text-xs md:text-[11px]">
        <span className="text-muted-foreground">
          ملاحظة داخلية: العميلة جاهزة للتجربة، تابعها اليوم.
        </span>
        <span className="font-bold text-teal">مُسندة إلى فريق المبيعات</span>
      </div>
    </div>
  );
}

function AiVisual() {
  const sourceIcons = {
    knowledge: LuBookOpen,
    sheets: LuFileSpreadsheet,
    booking: LuCalendarCheck,
  };
  return (
    <div className="flex h-full flex-col justify-center gap-2.5">
      <motion.div
        {...inView}
        className="self-start rounded-2xl rounded-ss-sm bg-card px-3 py-2 text-xs font-semibold text-heading shadow-card"
      >
        هل يتوفر موعد يوم الخميس مساءً؟
      </motion.div>
      <motion.div
        {...inView}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground md:text-[11px]"
      >
        <LuSparkles className="size-3.5 animate-pulse text-primary" /> يبحث في
        مصادر مؤسستك…
      </motion.div>
      <motion.div
        {...inView}
        transition={{ delay: 0.35 }}
        className="flex flex-wrap gap-1.5"
      >
        {FEATURE_AI_SOURCES.map((source) => {
          const Icon = sourceIcons[source.icon as keyof typeof sourceIcons];
          return (
            <span
              key={source.label}
              className="flex items-center gap-1 rounded-lg border bg-card px-2 py-1 text-xs font-bold text-muted-foreground md:text-[10px]"
            >
              <Icon className="size-3" /> {source.label}
            </span>
          );
        })}
      </motion.div>
      <motion.div
        {...inView}
        transition={{ delay: 0.55 }}
        className="self-end rounded-2xl rounded-se-sm bg-primary px-3 py-2 text-xs font-semibold leading-6 text-primary-foreground shadow-glow-primary"
      >
        نعم، يتوفر موعد الخميس الساعة 6:00 م. هل أؤكده لك؟
      </motion.div>
    </div>
  );
}

function BookingVisual() {
  return (
    <div className="flex h-full flex-col justify-center rounded-2xl border bg-card p-4 shadow-card">
      <p className="mb-3 flex items-center gap-1.5 text-xs font-extrabold text-heading">
        <LuCalendarCheck className="size-4 text-primary" /> الخميس
      </p>
      <div className="grid grid-cols-4 gap-1.5">
        {FEATURE_BOOKING_SLOTS.map((t) => (
          <span
            key={t}
            className={cn(
              "rounded-lg border py-2 text-center text-xs font-bold md:text-[11px]",
              t === "6:00 م"
                ? "border-teal bg-teal text-teal-foreground shadow-glow-teal"
                : "text-muted-foreground",
            )}
          >
            {t}
          </span>
        ))}
      </div>
      <motion.div
        {...inView}
        transition={{ delay: 0.3 }}
        className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-teal-tint py-2 text-xs font-bold text-teal"
      >
        <LuCheck className="size-3.5" /> تم تأكيد الحجز
      </motion.div>
    </div>
  );
}

function PipelineVisual() {
  const stages = FEATURE_PIPELINE_STAGES;
  return (
    <div className="grid h-full grid-cols-3 gap-2">
      {stages.map((s, i) => (
        <div key={s} className="flex flex-col gap-2 rounded-xl bg-card/70 p-2">
          <span className="text-xs font-extrabold text-muted-foreground md:text-[10px]">
            {s}
          </span>
          <div className="h-8 rounded-lg border border-dashed" />
          {i === 1 && (
            <motion.div
              initial={{ x: 0 }}
              whileInView={{ x: [0, 0, -110, -110] }}
              viewport={{ once: true }}
              transition={{
                duration: 2.4,
                delay: 0.6,
                times: [0, 0.3, 0.7, 1],
                ease,
              }}
              className="relative z-10 rounded-lg border border-primary-soft bg-card p-2 shadow-float"
            >
              <p className="text-xs font-bold text-heading md:text-[10px]">
                اشتراك سنوي
              </p>
              <p className="font-en text-xs font-black text-primary">$1,200</p>
              <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground md:text-[9px]">
                <LuSparkles className="size-2.5 text-primary" /> أنشأه AI · أحمد
              </p>
            </motion.div>
          )}
          <div className="h-8 rounded-lg border border-dashed" />
        </div>
      ))}
    </div>
  );
}

function TicketVisual() {
  return (
    <div className="flex h-full flex-col justify-center rounded-2xl border bg-card p-4 shadow-card">
      <div className="flex items-center justify-between">
        <span className="font-en text-xs font-black text-heading">#1042</span>
        <span className="rounded-full bg-destructive-soft px-2 py-0.5 text-xs font-bold text-destructive md:text-[10px]">
          أولوية عالية
        </span>
      </div>
      <p className="mt-2 text-sm font-bold text-heading">
        استفسار عن فاتورة مفتوحة
      </p>
      <div className="mt-4 flex items-center gap-2">
        <span className="rounded-full bg-amber/10 px-2 py-1 text-xs font-bold text-amber md:text-[10px]">
          قيد المعالجة
        </span>
        <LuArrowLeft className="size-3 text-muted-foreground" />
        <motion.span
          initial={{ opacity: 0.3, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="rounded-full bg-teal px-2 py-1 text-xs font-bold text-teal-foreground md:text-[10px]"
        >
          تم الحل ✓
        </motion.span>
      </div>
    </div>
  );
}

function IntegrationsVisual() {
  const items = FEATURE_INTEGRATIONS;
  return (
    <div className="relative flex h-full items-center justify-center">
      <svg
        className="absolute inset-0 size-full"
        viewBox="0 0 400 200"
        preserveAspectRatio="none"
        aria-hidden
      >
        {[30, 70, 130, 170].map((y, i) => (
          <motion.path
            key={i}
            d={`M200 100 C ${i % 2 ? 260 : 140} 100, ${i % 2 ? 300 : 100} ${y}, ${i % 2 ? 360 : 40} ${y}`}
            fill="none"
            stroke="var(--primary)"
            strokeOpacity="0.35"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: i * 0.15 }}
          />
        ))}
      </svg>
      <div className="relative z-10 grid size-16 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground shadow-glow-primary">
        <LuWebhook className="size-7" />
      </div>
      <div className="absolute inset-0 grid grid-cols-2 content-between gap-y-3 py-1 sm:grid-cols-3">
        {items.map((t, i) => (
          <motion.span
            key={t}
            {...inView}
            transition={{ delay: 0.2 + i * 0.08 }}
            className={cn(
              "w-fit rounded-xl border bg-card px-3 py-1.5 text-xs font-extrabold text-heading shadow-card",
              i % 2 ? "justify-self-start" : "justify-self-end",
              i >= 2 && i <= 3 && "hidden sm:block",
            )}
          >
            {t}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function RatingVisual() {
  return (
    <div className="flex h-full flex-col items-center justify-center rounded-2xl border bg-card p-4 shadow-card">
      <p className="text-sm font-extrabold text-heading">قيّم خدمتنا</p>
      <div className="mt-3 flex gap-1" dir="ltr">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.span
            key={i}
            initial={{ scale: 0, rotate: -40 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.1, type: "spring" }}
          >
            <LuStar className="size-7 fill-amber text-amber" />
          </motion.span>
        ))}
      </div>
      <span className="mt-3 rounded-full bg-teal-tint px-3 py-1 text-xs font-bold text-teal">
        ممتاز · شكرًا لتقييمك!
      </span>
    </div>
  );
}

interface ShowcaseSlot {
  icon: typeof LuInbox;
  renderVisual: () => ReactNode;
  wrapperClass?: string;
  delay?: number;
}

const SHOWCASE_SLOTS: ShowcaseSlot[] = [
  {
    icon: LuInbox,
    renderVisual: () => <InboxVisual />,
    wrapperClass: "md:col-span-2",
  },
  { icon: LuSparkles, renderVisual: () => <AiVisual />, delay: 0.1 },
  { icon: LuCalendarCheck, renderVisual: () => <BookingVisual /> },
  {
    icon: LuMessageSquareText,
    renderVisual: () => <PipelineVisual />,
    delay: 0.1,
  },
  { icon: LuTicket, renderVisual: () => <TicketVisual />, delay: 0.2 },
  {
    icon: LuWebhook,
    renderVisual: () => <IntegrationsVisual />,
    wrapperClass: "md:col-span-2",
    delay: 0.1,
  },
  { icon: LuStar, renderVisual: () => <RatingVisual />, delay: 0.1 },
];

function splitFooterText(footerText: string): {
  headline: string;
  body: string;
} {
  const dotIdx = footerText.indexOf(". ");
  if (dotIdx !== -1) {
    return {
      headline: footerText.slice(0, dotIdx + 1).trim(),
      body: footerText.slice(dotIdx + 2).trim(),
    };
  }
  return { headline: footerText, body: "" };
}

function WhatsAppPreviewScreen() {
  return (
    <div
      className="flex h-full flex-col overflow-hidden bg-[#eaf1e9] text-right font-sans"
      dir="rtl"
    >
      <div className="flex items-center gap-2 bg-success px-2.5 py-3 text-primary-foreground">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary-foreground/20 text-xs font-black">
          س
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[10px] font-extrabold">سارة أحمد</p>
          <p className="text-[8px] opacity-80">متصلة الآن</p>
        </div>
        <LuPhone className="size-3.5" />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-2">
        <p className="mx-auto rounded-full bg-card/80 px-2.5 py-1 text-[8px] font-bold text-muted-foreground shadow-sm">
          اليوم
        </p>
        <div className="max-w-[88%] self-start rounded-xl rounded-ss-sm bg-card px-2.5 py-2 text-[9px] leading-4 text-heading shadow-sm">
          مرحباً، أود معرفة تفاصيل العرض المناسب لفريقي.
          <span className="mt-1 block text-left font-en text-[7px] text-muted-foreground">
            10:24
          </span>
        </div>
        <div className="max-w-[88%] self-end rounded-xl rounded-se-sm bg-success/15 px-2.5 py-2 text-[9px] leading-4 text-heading shadow-sm">
          أهلاً سارة! يسعدني مساعدتك. كم عدد أفراد فريق المبيعات؟
          <span className="mt-1 block text-left font-en text-[7px] text-muted-foreground">
            10:25
          </span>
        </div>
        <div className="max-w-[88%] self-start rounded-xl rounded-ss-sm bg-card px-2.5 py-2 text-[9px] leading-4 text-heading shadow-sm">
          لدينا 8 موظفين ونحتاج إلى متابعة المكالمات والرسائل.
          <span className="mt-1 block text-left font-en text-[7px] text-muted-foreground">
            10:26
          </span>
        </div>
        <div className="max-w-[88%] self-end rounded-xl rounded-se-sm bg-success/15 px-2.5 py-2 text-[9px] leading-4 text-heading shadow-sm">
          تمام، أرسلت لك التفاصيل وسأتابع معك هنا.
          <span className="mt-1 block text-left font-en text-[7px] text-muted-foreground">
            10:26
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-border/60 bg-card p-2">
        <LuMessageCircle className="size-3.5 shrink-0 text-success" />
        <span className="flex-1 rounded-full bg-muted px-2.5 py-1.5 text-[8px] text-muted-foreground">
          اكتب رسالة...
        </span>
        <LuSend className="size-3.5 shrink-0 text-success" />
      </div>
    </div>
  );
}

export function Features() {
  const { data: showcaseBlock, isLoading } = usePageBlock<ShowcaseBlockData>(
    "home",
    "showcase",
  );

  if (isLoading && !showcaseBlock) {
    return (
      <section id="features" className="relative px-4 py-16 sm:px-6 lg:px-8">
        <div className="absolute inset-x-0 top-0 -z-10 h-150 bg-sky" />
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
          <div className="h-7 w-40 animate-pulse rounded-full bg-card" />
          <div className="h-12 w-80 animate-pulse rounded-2xl bg-card" />
          <div className="h-8 w-full max-w-xl animate-pulse rounded-xl bg-card/70" />
        </div>
        <div className="mx-auto mt-8 grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <div
              key={idx}
              className={cn(
                "h-96 animate-pulse rounded-3xl border bg-card/70",
                idx === 0 && "md:col-span-2",
              )}
            />
          ))}
        </div>
      </section>
    );
  }

  if (!showcaseBlock) {
    return null;
  }

  const { title, highlight } = splitTitleHighlight(showcaseBlock.title);
  const items = showcaseBlock.items ?? [];
  const beforePhoneItems = items.slice(0, 6);
  const afterPhoneItems = items.slice(6);
  const { headline: footerHeadline, body: footerBody } = splitFooterText(
    showcaseBlock.footer_text || "",
  );

  return (
    <section id="features" className="relative px-4 py-16 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-150 bg-sky" />
      <SectionHeading
        eyebrow={showcaseBlock.eyebrow}
        title={title}
        highlight={highlight}
        subtitle={showcaseBlock.subtitle}
      />

      <div className="mx-auto mt-8 flex max-w-7xl snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-smooth pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:w-[78vw] [&>*]:max-w-sm [&>*]:shrink-0 [&>*]:snap-start sm:grid sm:grid-cols-1 sm:snap-none sm:overflow-visible sm:pb-0 sm:[&>*]:w-auto sm:[&>*]:max-w-none sm:[&>*]:shrink md:grid-cols-2 xl:grid-cols-3 [&>*]:min-w-0">
        {beforePhoneItems.map((item, idx) => {
          const slot = SHOWCASE_SLOTS[idx % SHOWCASE_SLOTS.length];
          return (
            <Reveal
              key={`${item.title}-${idx}`}
              delay={slot.delay}
              className={slot.wrapperClass}
            >
              <Feature
                className="h-full"
                icon={slot.icon}
                visual={slot.renderVisual()}
                title={item.title}
                desc={item.description}
                bullets={item.points ?? []}
              />
            </Reveal>
          );
        })}

        <div className="hidden min-w-0 max-w-xl flex-col items-center gap-4 xl:row-span-2 xl:flex">
          <div className="flex w-full max-w-[220px] flex-col items-center transform-gpu">
            <span className="mb-2 flex items-center justify-center gap-1 rounded-full border bg-card px-2.5 py-1 text-[9px] font-extrabold text-heading shadow-card">
              <LuPhone className="size-3 text-success" />
              مكالمة هاتفية
            </span>
            <MockFrame
              device="iPhone 17"
              color="black"
              width={402 / 1.5}
              height={874 / 1.8}
              zoom={0.78}
              hideNotch
            >
              <div
                className="relative flex h-full flex-col justify-between overflow-hidden bg-linear-to-b from-card via-card/95 to-background p-5 text-right font-sans"
                dir="rtl"
              >
                {/* Top Status Bar */}
                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex size-2">
                      <span className="absolute size-full animate-ping-soft rounded-full bg-success" />
                      <span className="relative size-2 rounded-full bg-success" />
                    </span>
                    <span className="text-xs font-extrabold text-success md:text-[11px]">
                      مكالمة واردة
                    </span>
                  </div>
                  <span className="font-en text-xs text-muted-foreground md:text-[10px]">
                    امتداد 204
                  </span>
                </div>

                {/* Caller Avatar & Info */}
                <div className="flex flex-col items-center py-3">
                  <div className="relative">
                    <span className="absolute inset-0 -m-2.5 animate-ping-soft rounded-full bg-primary/25" />
                    <span className="relative grid size-16 place-items-center rounded-2xl bg-gradient-brand text-2xl font-black text-primary-foreground shadow-glow-primary">
                      س
                    </span>
                  </div>
                  <p className="mt-3 text-base font-black text-heading">
                    سارة أحمد
                  </p>
                  <p className="text-xs font-bold text-muted-foreground md:text-[11px]">
                    شركة الأفق للتجارة والتقنية
                  </p>

                  {/* Audio Wave Simulation */}
                  <div className="mt-3 flex items-center justify-center gap-1">
                    {[4, 14, 8, 18, 22, 12, 6, 16, 10].map((h, i) => (
                      <span
                        key={i}
                        className="w-1 rounded-full bg-success animate-pulse"
                        style={{
                          height: `${h}px`,
                          animationDelay: `${i * 0.12}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* CRM Context Preview Card */}
                <div className="rounded-2xl border border-primary-soft bg-primary-tint/60 p-3.5 backdrop-blur shadow-sm">
                  <div className="mb-2 flex items-center justify-between text-xs font-extrabold text-primary md:text-[11px]">
                    <span>سياق العميل الفوري</span>
                    <span className="rounded-full bg-primary/15 px-2 py-0.5 text-xs font-bold md:text-[9px]">
                      عميل مميز
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="rounded-xl bg-card p-2 border">
                      <p className="text-xs text-muted-foreground md:text-[10px]">
                        الصفقة المفتوحة
                      </p>
                      <p className="text-xs font-black text-heading">
                        18,500 ر.س
                      </p>
                    </div>
                    <div className="rounded-xl bg-card p-2 border">
                      <p className="text-xs text-muted-foreground md:text-[10px]">
                        آخر تواصل
                      </p>
                      <p className="text-xs font-black text-heading">
                        منذ ساعتين
                      </p>
                    </div>
                  </div>
                  <div className="mt-2.5 rounded-lg bg-card p-2 text-xs leading-relaxed text-heading border md:text-[10px]">
                    <b className="text-primary">آخر ملاحظة:</b> طلبت عرض سعر
                    مخصص للباقة السنوية.
                  </div>
                </div>

                {/* Call Action Buttons */}
                <div className="mt-3 flex items-center justify-around pb-2">
                  <div className="flex flex-col items-center gap-1">
                    <span className="grid size-11 place-items-center rounded-full bg-destructive text-destructive-foreground shadow-md transition-transform hover:scale-105">
                      <LuPhoneOff className="size-4.5" />
                    </span>
                    <span className="text-xs font-bold text-muted-foreground md:text-[10px]">
                      رفض
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <span className="grid size-12 place-items-center rounded-full bg-success text-primary-foreground shadow-glow-primary transition-transform hover:scale-105 animate-ring">
                      <LuPhone className="size-5" />
                    </span>
                    <span className="text-xs font-bold text-success md:text-[10px]">
                      قبول وفتح الملف
                    </span>
                  </div>
                </div>
              </div>
            </MockFrame>
          </div>
          <div className="flex w-full max-w-[220px] flex-col items-center transform-gpu">
            <span className="mb-2 flex items-center justify-center gap-1 rounded-full border bg-card px-2.5 py-1 text-[9px] font-extrabold text-heading shadow-card">
              <LuMessageCircle className="size-3 text-success" />
              واتساب
            </span>
            <MockFrame
              device="iPhone 17"
              color="black"
              width={402 / 1.5}
              height={874 / 1.8}
              zoom={0.78}
              hideNotch
            >
              <WhatsAppPreviewScreen />
            </MockFrame>
          </div>
        </div>

        {afterPhoneItems.map((item, offsetIdx) => {
          const slot = SHOWCASE_SLOTS[(6 + offsetIdx) % SHOWCASE_SLOTS.length];
          return (
            <Reveal
              key={`${item.title}-${6 + offsetIdx}`}
              delay={slot.delay}
              className={slot.wrapperClass}
            >
              <Feature
                className="h-full"
                icon={slot.icon}
                visual={slot.renderVisual()}
                title={item.title}
                desc={item.description}
                bullets={item.points ?? []}
              />
            </Reveal>
          );
        })}

        {showcaseBlock.footer_cta?.label && (
          <Reveal delay={0.2}>
            <a
              href={showcaseBlock.footer_cta.url || "#pricing"}
              className="group relative flex h-full min-h-105 flex-col justify-between overflow-hidden rounded-3xl bg-gradient-brand p-8 text-primary-foreground shadow-glow-primary"
            >
              <div className="absolute -left-20 -top-20 size-64 rounded-full bg-card/10 blur-2xl" />
              <div className="absolute -bottom-24 -right-10 size-72 rounded-full bg-card/10 blur-2xl" />
              <LuSparkles className="relative size-10" />
              <div className="relative">
                {footerHeadline && (
                  <h3 className="text-3xl font-black leading-snug text-primary-foreground">
                    {footerHeadline}
                  </h3>
                )}
                {footerBody && (
                  <p className="mt-3 text-sm leading-7 opacity-90">
                    {footerBody}
                  </p>
                )}
                <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-sm font-extrabold text-primary transition-transform group-hover:-translate-x-1">
                  {showcaseBlock.footer_cta.label}{" "}
                  <LuArrowLeft className="size-4" />
                </span>
              </div>
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}
