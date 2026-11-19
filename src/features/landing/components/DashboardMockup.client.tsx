"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { CountUp } from "@/components/motion/CountUp.client";
import { ease } from "@/components/motion/Reveal.client";
import { 
  LuBot, 
  LuCircleCheck, 
  LuEye, 
  LuFileText , 
  LuLayoutDashboard, 
  LuMessageCircle, 
  LuSparkles, 
  LuTrophy, 
  LuUsers, 
  LuWallet 
} from "react-icons/lu";

const TABS = [
  { id: "crm", label: "لوحة التحكم والـ CRM", icon: LuLayoutDashboard },
  { id: "chat", label: "مركز الواتساب وسولي AI", icon: LuMessageCircle },
  { id: "deal", label: "غرف الصفقات", icon: LuFileText  },
] as const;
type TabId = (typeof TABS)[number]["id"];

export function DashboardMockup() {
  const [tab, setTab] = useState<TabId>("crm");
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setTab((p) => TABS[(TABS.findIndex((x) => x.id === p) + 1) % TABS.length]?.id ?? "crm"), 6000);
    return () => clearInterval(t);
  }, [auto]);

  return (
    <div className="overflow-hidden rounded-[28px] border border-card bg-card/90 shadow-float backdrop-blur-xl">
      {/* Window chrome */}
      <div className="flex flex-col gap-3 border-b bg-background/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5" dir="ltr">
            <span className="size-3 rounded-full bg-destructive/80" />
            <span className="size-3 rounded-full bg-amber/80" />
            <span className="size-3 rounded-full bg-success/80" />
          </div>
          <div className="hidden rounded-full border bg-card px-4 py-1 font-en text-xs text-muted-foreground md:block" dir="ltr">
            https://app.saleszawy.com/dashboard
          </div>
        </div>
        <div className="relative flex gap-1 overflow-x-auto rounded-full border bg-card p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTab(t.id);
                setAuto(false);
              }}
              className={cn(
                "relative flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors",
                tab === t.id ? "text-primary-foreground" : "text-muted-foreground hover:text-heading",
              )}
            >
              {tab === t.id && (
                <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-primary shadow-glow-primary" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
              )}
              <t.icon className="relative size-3.5" />
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative min-h-100 bg-sky p-4 sm:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.5, ease }}
          >
            {tab === "crm" && <CrmView />}
            {tab === "chat" && <ChatView />}
            {tab === "deal" && <DealView />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Kpi({ icon: Icon, label, value, unit, note, tone }: { icon: typeof LuTrophy; label: string; value: number; unit: string; note: string; tone: "primary" | "teal" | "amber" | "pink" }) {
  const tones = {
    primary: "bg-primary-tint text-primary",
    teal: "bg-teal-tint text-teal",
    amber: "bg-amber/10 text-amber",
    pink: "bg-pink/10 text-pink",
  };
  return (
    <div className="rounded-2xl border bg-card p-4 shadow-card">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-muted-foreground">{label}</span>
        <span className={cn("grid size-8 place-items-center rounded-lg", tones[tone])}>
          <Icon className="size-4" />
        </span>
      </div>
      <div className="mt-3 flex items-baseline gap-1.5">
        <CountUp to={value} className="text-2xl font-extrabold text-heading" />
        <span className="text-xs font-bold text-muted-foreground">{unit}</span>
      </div>
      <p className="mt-1 text-xs font-semibold text-success md:text-[11px]">{note}</p>
    </div>
  );
}

const BARS = [38, 52, 44, 68, 58, 80, 72, 94, 86, 100, 90, 112];

function CrmView() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 lg:grid-cols-4">
        <Kpi icon={LuTrophy} label="إجمالي الصفقات المغلقة" value={342} unit="صفقة" note="↑ 34% هذا الشهر" tone="amber" />
        <Kpi icon={LuBot} label="استجابات Soli AI التلقائية" value={8920} unit="رد" note="متوسط السرعة: 1.2 ثانية" tone="primary" />
        <Kpi icon={LuUsers} label="العملاء المحتملون (Leads)" value={1482} unit="عميل" note="تم التوزيع الآلي 100%" tone="teal" />
        <Kpi icon={LuWallet} label="الإيراد المحقق" value={540000} unit="ر.س" note="عمولات المبيعات محسوبة" tone="pink" />
      </div>
      <div className="grid gap-3 lg:grid-cols-5">
        <div className="rounded-2xl border bg-card p-4 shadow-card lg:col-span-3">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-sm font-extrabold">قائمة الصفقات الحية والمتابعة اللحظية</h4>
            <span className="flex items-center gap-1.5 rounded-full bg-teal-tint px-2.5 py-1 text-xs font-bold text-teal md:text-[10px]">
              <span className="size-1.5 animate-pulse rounded-full bg-teal" /> مزامنة حية مع الواتساب
            </span>
          </div>
          {[
            { n: "م. عبدالله القحطاني", c: "شركة الأفق للتقنية | واتساب متصل", v: "45,000", s: "عقد مرسل (Deal Room)", p: 92, o: "أحمد السعيد" },
            { n: "د. سارة المنصور", c: "مجموعة المنصور الطبية | صيد B2B", v: "72,000", s: "مفاوضات متقدمة", p: 85, o: "خالد الشمري" },
          ].map((d, i) => (
            <div key={d.n} className={cn("flex items-center gap-3 py-3", i === 0 && "border-b")}>
              <div className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-brand text-xs font-bold text-primary-foreground">{d.n.split(" ")[1]?.[0]}</div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-heading">{d.n}</p>
                <p className="truncate text-xs text-muted-foreground md:text-[11px]">{d.c}</p>
              </div>
              <div className="hidden text-center sm:block">
                <p className="font-en text-sm font-extrabold text-heading">{d.v} <span className="font-sans text-xs text-muted-foreground md:text-[10px]">ر.س</span></p>
                <p className="text-xs font-bold text-primary md:text-[10px]">{d.s}</p>
              </div>
              <div className="w-16 shrink-0 sm:w-20">
                <div className="mb-1 flex justify-between text-xs font-bold md:text-[10px]">
                  <span className="text-muted-foreground">نية الشراء</span>
                  <span className="font-en text-teal">{d.p}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${d.p}%` }} transition={{ duration: 1.4, delay: 0.3 + i * 0.2, ease }} className="h-full rounded-full bg-gradient-brand" />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border bg-card p-4 shadow-card lg:col-span-2">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-extrabold">نمو الإيرادات</h4>
            <span className="font-en text-xs font-bold text-success">+34%</span>
          </div>
          <div className="mt-4 flex h-32 items-end gap-1.5" dir="ltr">
            {BARS.map((b, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${(b / 112) * 100}%` }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.05, ease }}
                className={cn("flex-1 rounded-t-md", i === BARS.length - 3 ? "bg-gradient-brand" : "bg-primary-soft")}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatView() {
  const [typing, setTyping] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setTyping(false), 1600);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="hidden rounded-2xl border bg-card p-3 shadow-card lg:block">
        <div className="mb-2 flex items-center justify-between px-1">
          <h4 className="text-sm font-extrabold">المحادثات النشطة</h4>
          <span className="text-xs font-bold text-success md:text-[10px]">● 3 متصلين الآن</span>
        </div>
        {["عبدالله القحطاني", "متجر الريان", "سارة أحمد"].map((n, i) => (
          <div key={n} className={cn("flex items-center gap-2.5 rounded-xl p-2.5", i === 0 && "bg-primary-tint")}>
            <div className="grid size-9 place-items-center rounded-full bg-primary-soft text-xs font-bold text-primary">{n[0]}</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-heading">{n}</p>
              <p className="truncate text-xs text-muted-foreground md:text-[11px]">{i === 0 ? "هل العرض يشمل الربط مع نظام المحاسبة؟" : "شكرًا، تم الاستلام"}</p>
            </div>
            {i === 0 && <span className="text-xs font-bold text-teal md:text-[10px]">الآن</span>}
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3 rounded-2xl border bg-card p-4 shadow-card lg:col-span-2">
        <div className="flex items-center gap-2.5 border-b pb-3">
          <div className="grid size-9 place-items-center rounded-full bg-success text-xs font-bold text-primary-foreground">ع</div>
          <div>
            <p className="text-sm font-bold text-heading">عبدالله القحطاني</p>
            <p className="text-xs text-success md:text-[11px]">متصل عبر واتساب</p>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="max-w-[80%] self-start rounded-2xl rounded-ss-sm bg-muted px-4 py-3 text-sm leading-7 text-heading">
          مرحباً، وصلني عرضكم ونحتاج تفعيل المنظومة لـ 10 موظفين.. هل الربط جاهز اليوم؟
        </motion.div>
        <AnimatePresence mode="wait">
          {typing ? (
            <motion.div key="t" exit={{ opacity: 0 }} className="flex items-center gap-2 self-end rounded-2xl bg-primary-tint px-4 py-3">
              <LuSparkles className="size-4 text-primary" />
              <span className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.span key={i} animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }} className="size-1.5 rounded-full bg-primary" />
                ))}
              </span>
            </motion.div>
          ) : (
            <motion.div key="m" initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="max-w-[85%] self-end rounded-2xl rounded-se-sm border border-primary-soft bg-primary-tint px-4 py-3">
              <p className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-primary md:text-[11px]">
                <LuSparkles className="size-3.5" /> رد ذكي مولّد بواسطة Soli AI
              </p>
              <p className="text-sm leading-7 text-heading">
                أهلاً بك أ. عبدالله! نعم، يمكنك البدء فوراً وتفعيل حسابات الفريق في أقل من دقيقة. تم إرسال رابط غرفة الصفقات الخاصة بك للاطلاع على التفاصيل والتوقيع الإلكتروني 🚀
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function DealView() {
  return (
    <div className="mx-auto max-w-2xl rounded-3xl border bg-card p-6 shadow-card">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 rounded-full bg-teal-tint px-3 py-1 text-xs font-bold text-teal">
          <span className="size-1.5 animate-pulse rounded-full bg-teal" /> غرفة صفقات ذكية نشطة
        </span>
        <LuFileText className="size-5 text-primary" />
      </div>
      <h4 className="mt-4 text-lg font-extrabold">عرض تطوير وأتمتة مبيعات - شركة المسار للتقنية</h4>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-primary-tint p-4">
          <p className="text-xs font-bold text-muted-foreground">قيمة الصفقة</p>
          <p className="mt-1 text-xl font-extrabold text-primary"><CountUp to={48000} /> <span className="text-xs">ر.س</span></p>
        </div>
        <div className="rounded-2xl bg-muted p-4">
          <p className="flex items-center gap-1 text-xs font-bold text-muted-foreground"><LuEye className="size-3.5" /> مرات فتح العرض</p>
          <p className="mt-1 text-xl font-extrabold text-heading">5 مرات</p>
          <p className="text-xs text-muted-foreground md:text-[10px]">(3 أعضاء من الإدارة)</p>
        </div>
        <div className="rounded-2xl bg-teal-tint p-4">
          <p className="text-xs font-bold text-muted-foreground">حالة التوقيع والدفع</p>
          <p className="mt-1 flex items-center gap-1 text-sm font-extrabold text-teal"><LuCircleCheck className="size-4" /> جاهز للاعتماد الفوري</p>
        </div>
      </div>
      <div className="mt-6">
        <div className="mb-2 flex justify-between text-xs font-bold text-muted-foreground">
          <span>مسار الصفقة</span>
          <span className="font-en">4 / 5</span>
        </div>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <motion.div key={s} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: s * 0.12, duration: 0.5, ease }} className={cn("h-2 flex-1 origin-right rounded-full", s <= 4 ? "bg-gradient-brand" : "bg-muted")} />
          ))}
        </div>
      </div>
    </div>
  );
}