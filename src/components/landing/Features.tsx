"use client";
import { motion } from "framer-motion";
import { MockFrame } from "react-mockframe";
import "react-mockframe/styles/mockframe.css";
import type { ReactNode } from "react";
import {
  LuArrowLeft,
  LuBellRing,
  LuBookOpen,
  LuCalendarCheck,
  LuCheck,
  LuFileSpreadsheet,
  LuInbox,
  LuMessageSquareText,
  LuPhone,
  LuPhoneOff,
  LuSearch,
  LuSmartphone,
  LuSparkles,
  LuStar,
  LuTicket,
  LuWebhook,
} from "react-icons/lu";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading, SpotlightCard, ease } from "./primitives";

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
  const rows = [
    {
      n: "سارة أحمد",
      m: "مرحبًا، أبحث عن خدمة لتنظيم تواصل فريقنا مع العملاء.",
      t: "09:41",
      tag: "جديدة",
    },
    { n: "متجر الريان", m: "هل الطلب جاهز للتوصيل؟", t: "09:20" },
    { n: "خالد منصور", m: "أريد حجز موعد يوم الخميس", t: "08:55" },
  ];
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
          <span className="relative grid size-8 shrink-0 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
            {r.n[0]}
            <span className="absolute -bottom-0.5 -left-0.5 size-3 rounded-full border-2 border-card bg-success" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-heading">{r.n}</p>
            <p className="truncate text-[11px] text-muted-foreground">{r.m}</p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="font-en text-[10px] text-muted-foreground">
              {r.t}
            </span>
            {r.tag && (
              <span className="rounded-full bg-teal px-1.5 py-0.5 text-[9px] font-bold text-teal-foreground">
                {r.tag}
              </span>
            )}
          </div>
        </motion.div>
      ))}
      <div className="mt-auto flex items-center justify-between rounded-xl border border-dashed bg-background px-3 py-2 text-[11px]">
        <span className="text-muted-foreground">
          ملاحظة داخلية: العميلة جاهزة للتجربة، تابعها اليوم.
        </span>
        <span className="font-bold text-teal">مُسندة إلى فريق المبيعات</span>
      </div>
    </div>
  );
}

function AiVisual() {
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
        className="flex items-center gap-1.5 text-[11px] font-bold text-muted-foreground"
      >
        <LuSparkles className="size-3.5 animate-pulse text-primary" /> يبحث في
        مصادر مؤسستك…
      </motion.div>
      <motion.div
        {...inView}
        transition={{ delay: 0.35 }}
        className="flex flex-wrap gap-1.5"
      >
        {[
          { i: LuBookOpen, t: "قاعدة المعرفة" },
          { i: LuFileSpreadsheet, t: "Google Sheets" },
          { i: LuCalendarCheck, t: "الحجوزات" },
        ].map((s) => (
          <span
            key={s.t}
            className="flex items-center gap-1 rounded-lg border bg-card px-2 py-1 text-[10px] font-bold text-muted-foreground"
          >
            <s.i className="size-3" /> {s.t}
          </span>
        ))}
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
        {["4:00 م", "5:00 م", "6:00 م", "7:00 م"].map((t) => (
          <span
            key={t}
            className={cn(
              "rounded-lg border py-2 text-center text-[11px] font-bold",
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
  const stages = ["عميل جديد", "عرض سعر", "صفقة ناجحة"];
  return (
    <div className="grid h-full grid-cols-3 gap-2">
      {stages.map((s, i) => (
        <div key={s} className="flex flex-col gap-2 rounded-xl bg-card/70 p-2">
          <span className="text-[10px] font-extrabold text-muted-foreground">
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
              <p className="text-[10px] font-bold text-heading">اشتراك سنوي</p>
              <p className="font-en text-xs font-black text-primary">$1,200</p>
              <p className="mt-1 flex items-center gap-1 text-[9px] text-muted-foreground">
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
        <span className="rounded-full bg-destructive-soft px-2 py-0.5 text-[10px] font-bold text-destructive">
          أولوية عالية
        </span>
      </div>
      <p className="mt-2 text-sm font-bold text-heading">
        استفسار عن فاتورة مفتوحة
      </p>
      <div className="mt-4 flex items-center gap-2">
        <span className="rounded-full bg-amber/10 px-2 py-1 text-[10px] font-bold text-amber">
          قيد المعالجة
        </span>
        <LuArrowLeft className="size-3 text-muted-foreground" />
        <motion.span
          initial={{ opacity: 0.3, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="rounded-full bg-teal px-2 py-1 text-[10px] font-bold text-teal-foreground"
        >
          تم الحل ✓
        </motion.span>
      </div>
    </div>
  );
}

function IntegrationsVisual() {
  const items = [
    "تاجر لينك",
    "سراج",
    "كريستال",
    "يسر باي",
    "Google Sheets",
    "API",
  ];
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

function MobileVisual() {
  return (
    <div className="flex h-full items-end justify-center">
      <div className="h-[115%] w-44 translate-y-6 rounded-[2rem] border-[6px] border-heading bg-background p-3 shadow-float">
        <div className="mb-3 flex items-center justify-between text-[9px] font-bold text-heading">
          <span className="font-en">9:41</span>
          <span>Saleszawy</span>
        </div>
        {[
          {
            i: LuMessageSquareText,
            t: "رسالة جديدة من سارة أحمد",
            c: "text-success",
          },
          { i: LuTicket, t: "أُسندت إليك التذكرة #1042", c: "text-primary" },
          {
            i: LuBellRing,
            t: "مكالمة فائتة · خالد منصور",
            c: "text-destructive",
          },
        ].map((n, k) => (
          <motion.div
            key={n.t}
            {...inView}
            transition={{ delay: k * 0.15 }}
            className="mb-1.5 flex items-center gap-1.5 rounded-lg bg-card p-1.5 shadow-card"
          >
            <n.i className={cn("size-3 shrink-0", n.c)} />
            <span className="text-[9px] font-bold leading-4 text-heading">
              {n.t}
            </span>
          </motion.div>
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

export function Features() {
  return (
    <section id="features" className="relative px-4 py-28 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-[600px] bg-sky" />
      <SectionHeading
        eyebrow="إدارة علاقات العملاء عبر قنواتك"
        title="عملاء ومبيعات وخدمة،"
        highlight="في مكان واحد."
        subtitle="اربط المحادثة بما يليها من متابعة أو حجز أو طلب دعم، مع أدوات تتكامل حول ملف العميل."
      />

      <div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
        <Reveal className="md:col-span-2">
          <Feature
            className="h-full"
            icon={LuInbox}
            visual={<InboxVisual />}
            title="محادثة واحدة لكل عميل"
            desc="اجمع رسائل الحسابات المرتبطة بالعميل عبر القنوات المدعومة في محادثة واحدة مرتبة زمنيًا، ليواصل فريقك من حيث توقف."
            bullets={[
              "تعيين للمستخدمين والأقسام، يدويًا أو تلقائيًا",
              "ملاحظات داخلية ووسوم وردود سريعة",
            ]}
          />
        </Reveal>
        <Reveal delay={0.1}>
          <Feature
            className="h-full"
            icon={LuSparkles}
            visual={<AiVisual />}
            title="ذكاء اصطناعي يستند إلى معرفتك"
            desc="استخدم قاعدة معرفتك ومصادرك المتصلة لدعم الردود وتلخيص المحادثات، وفق إعداد مؤسستك."
            bullets={[
              "OpenAI و Google Gemini و Moonshot Kimi بحسب الإعداد",
              "رصيد مُدار أو مفتاحك الخاص لدى المزوّد المدعوم",
            ]}
          />
        </Reveal>
        <Reveal>
          <Feature
            className="h-full"
            icon={LuCalendarCheck}
            visual={<BookingVisual />}
            title="مواعيد مرتبطة بالمحادثة"
            desc="نظّم الخدمات والموارد وأوقات العمل، وساعد العميل على حجز الموعد المناسب."
            bullets={[
              "التحقق من الأوقات المتاحة قبل الحجز",
              "تعديل الموعد أو إلغاؤه وفق الصلاحيات والسياسات",
            ]}
          />
        </Reveal>
        <Reveal delay={0.1}>
          <Feature
            className="h-full"
            icon={LuMessageSquareText}
            visual={<PipelineVisual />}
            title="متابعة واضحة لكل فرصة"
            desc="تابع العملاء المحتملين عبر مراحل البيع بدل أن تبقى الفرصة داخل الرسائل."
            bullets={[
              "مسؤول وقيمة وموعد متابعة لكل فرصة",
              "عرض المراحل وسجل الانتقالات",
            ]}
          />
        </Reveal>
        <Reveal delay={0.2}>
          <Feature
            className="h-full"
            icon={LuTicket}
            visual={<TicketVisual />}
            title="طلبات دعم لا تضيع"
            desc="حوّل احتياج العميل إلى تذكرة أو مهمة يمكن لفريقك متابعة حالتها."
            bullets={[
              "حالات وأولويات وتعيين ومواعيد خدمة",
              "تعليقات ومرفقات ومهام مرتبطة أو مستقلة",
            ]}
          />
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-2">
          <Feature
            className="h-full"
            icon={LuWebhook}
            visual={<IntegrationsVisual />}
            title="بيانات تجارتك بجوار المحادثة"
            desc="اربط تاجر لينك والأنظمة المحاسبية المدعومة لإتاحة بيانات المنتجات والطلبات المصرح بها."
            bullets={[
              "طلبات وفواتير ومخزون بحسب التكامل المتصل",
              "Webhooks وواجهات API وفق الصلاحيات",
            ]}
          />
        </Reveal>
        <div className="row-span-2 max-w-xl">
          <div className="w-[260px] transform-gpu">
            <MockFrame
              device="iPhone 17"
              color="black"
              width={400}
              height={920}
              hideNotch
            >
              <div
                className="relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-b from-card via-card/95 to-background p-5 text-right font-sans"
                dir="rtl"
              >
                {/* Top Status Bar */}
                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex size-2">
                      <span className="absolute size-full animate-ping-soft rounded-full bg-success" />
                      <span className="relative size-2 rounded-full bg-success" />
                    </span>
                    <span className="text-[11px] font-extrabold text-success">
                      مكالمة واردة · واتساب
                    </span>
                  </div>
                  <span className="font-en text-[10px] text-muted-foreground">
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
                  <p className="text-[11px] font-bold text-muted-foreground">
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
                  <div className="mb-2 flex items-center justify-between text-[11px] font-extrabold text-primary">
                    <span>سياق العميل الفوري</span>
                    <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[9px] font-bold">
                      عميل مميز
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="rounded-xl bg-card p-2 border">
                      <p className="text-[10px] text-muted-foreground">
                        الصفقة المفتوحة
                      </p>
                      <p className="text-xs font-black text-heading">
                        18,500 ر.س
                      </p>
                    </div>
                    <div className="rounded-xl bg-card p-2 border">
                      <p className="text-[10px] text-muted-foreground">
                        آخر تواصل
                      </p>
                      <p className="text-xs font-black text-heading">
                        منذ ساعتين
                      </p>
                    </div>
                  </div>
                  <div className="mt-2.5 rounded-lg bg-card p-2 text-[10px] leading-relaxed text-heading border">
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
                    <span className="text-[10px] font-bold text-muted-foreground">
                      رفض
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <span className="grid size-12 place-items-center rounded-full bg-success text-primary-foreground shadow-glow-primary transition-transform hover:scale-105 animate-ring">
                      <LuPhone className="size-5" />
                    </span>
                    <span className="text-[10px] font-bold text-success">
                      قبول وفتح الملف
                    </span>
                  </div>
                </div>
              </div>
            </MockFrame>
          </div>
        </div>
        <Reveal delay={0.1}>
          <Feature
            className="h-full"
            icon={LuStar}
            visual={<RatingVisual />}
            title="قياس رضا وخدمة العملاء"
            desc="ارفع جودة الخدمة واستطلع آراء العملاء تلقائياً بعد إغلاق المحادثات أو إتمام الطلبات."
            bullets={[
              "استطلاعات رأي فورية عبر القنوات",
              "تقارير أداء وتقييم أداء الموظفين",
            ]}
          />
        </Reveal>
        <Reveal delay={0.2}>
          <a
            href="#pricing"
            className="group relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-brand p-8 text-primary-foreground shadow-glow-primary"
          >
            <div className="absolute -left-20 -top-20 size-64 rounded-full bg-card/10 blur-2xl" />
            <div className="absolute -bottom-24 -right-10 size-72 rounded-full bg-card/10 blur-2xl" />
            <LuSparkles className="relative size-10" />
            <div className="relative">
              <h3 className="text-3xl font-black leading-snug text-primary-foreground">
                كل ذلك.. وأكثر في اشتراك واحد
              </h3>
              <p className="mt-3 text-sm leading-7 opacity-90">
                ابدأ تجربتك المجانية لمدة 3 أيام بكامل الميزات.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-sm font-extrabold text-primary transition-transform group-hover:-translate-x-1">
                شاهد الباقات <LuArrowLeft className="size-4" />
              </span>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
