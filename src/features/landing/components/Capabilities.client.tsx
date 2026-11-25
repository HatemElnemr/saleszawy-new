'use client'
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { 
  LuArrowLeft, 
  LuChartColumn, 
  LuBot, 
  LuCalendarCheck, 
  LuCheck, 
  LuCrosshair, 
  LuFileText, 
  LuHandshake, 
  LuInbox, 
  LuPhoneCall, 
  LuSearch, 
  LuShieldCheck, 
  LuSparkles, 
  LuSquareKanban, 
  LuTicket, 
  LuTrophy, 
  LuUserPlus, 
  LuWebhook 
} from "react-icons/lu";
import type { IconType } from "react-icons"; // Equivalent for type LucideIcon
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { Reveal, ease } from "@/components/motion/Reveal.client";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { splitTitleHighlight } from "@/features/landing/utils/heading";
import type { BlockCta, FeaturesExplorerBlockData } from "@/types/page-block";


type Cat = "sales" | "comms" | "ai" | "ops";
type Capability = { id: string; cat: Cat; icon: IconType; title: string; tagline: string; desc: string; points: string[]; flow: string[] };

const CATS: { id: Cat | "all"; label: string }[] = [
  { id: "all", label: "الكل" },
  { id: "sales", label: "المبيعات" },
  { id: "comms", label: "التواصل" },
  { id: "ai", label: "الذكاء الاصطناعي" },
  { id: "ops", label: "الإدارة والأمان" },
];
const CAT_LABEL: Record<Cat, string> = { sales: "المبيعات", comms: "التواصل", ai: "الذكاء الاصطناعي", ops: "الإدارة والأمان" };

const CAPS: Capability[] = [
  { id: "leads", cat: "sales", icon: LuUserPlus, title: "إدارة وتوزيع العملاء المحتملين", tagline: "كل عميل جديد يصل للمندوب المناسب فوراً", desc: "استقبل العملاء من كل القنوات ووزّعهم آلياً ولحظياً على الفرق والفروع، حتى لا يضيع أي عميل أو يتأخر الرد عليه.", points: ["توزيع آلي ولحظي حسب الفرع أو الفريق", "مسؤول وموعد متابعة لكل عميل", "وسوم وملاحظات داخلية على ملف العميل", "سجل كامل لكل تواصل مع العميل"], flow: ["عميل جديد", "توزيع آلي", "متابعة المندوب"] },
  { id: "pipeline", cat: "sales", icon: LuSquareKanban, title: "مسار الفرص والصفقات", tagline: "تابع كل فرصة من أول رسالة حتى الإغلاق", desc: "انقل الفرص بين مراحل البيع بوضوح بدل أن تبقى داخل الرسائل، واعرف قيمة كل فرصة ومن المسؤول عنها.", points: ["مراحل بيع واضحة لكل فرصة", "قيمة متوقعة ومسؤول لكل صفقة", "سجل الانتقالات بين المراحل", "مواعيد متابعة لا تُنسى"], flow: ["فرصة", "تفاوض", "إغلاق"] },
  { id: "deals", cat: "sales", icon: LuHandshake, title: "غرف الصفقات والتوقيع الإلكتروني", tagline: "مساحة واحدة تجمعك بالعميل حتى التوقيع", desc: "اجمع العرض والمستندات والنقاش في غرفة خاصة لكل صفقة، ودع العميل يوقّع إلكترونياً دون مغادرة المنصة.", points: ["غرفة مستقلة لكل صفقة", "مشاركة العروض والمستندات", "توقيع إلكتروني مدمج", "إغلاق الصفقة بضغطة زر"], flow: ["مشاركة العرض", "مراجعة العميل", "توقيع"] },
  { id: "commissions", cat: "sales", icon: LuTrophy, title: "العمولات والحوافز", tagline: "احتساب تلقائي بدل الجداول اليدوية", desc: "تُحتسب عمولة كل مندوب تلقائياً عند إغلاق الصفقة، فيعرف فريقك إنجازه لحظة بلحظة.", points: ["احتساب تلقائي لعمولة كل صفقة", "قواعد حوافز حسب الفريق أو الفرع", "لوحة إنجاز لكل مندوب", "وداعاً للجداول اليدوية"], flow: ["صفقة مغلقة", "احتساب العمولة", "لوحة الإنجاز"] },
  { id: "hunter", cat: "sales", icon: LuCrosshair, title: "صائد الشركات B2B", tagline: "اكتشف شركات مستهدفة وأضفها لمسارك", desc: "ابحث عن الشركات التي تناسب نشاطك، وحوّلها مباشرة إلى عملاء محتملين داخل مسار المبيعات.", points: ["البحث عن شركات مستهدفة", "إضافتها مباشرة لمسار المبيعات", "تواصل عبر الواتساب من نفس الشاشة", "متابعة كل شركة حتى التحويل"], flow: ["بحث", "إضافة للمسار", "تواصل"] },
  { id: "inbox", cat: "comms", icon: LuInbox, title: "صندوق وارد موحد للواتساب والقنوات", tagline: "كل الأرقام والقنوات في شاشة واحدة", desc: "اجمع رسائل الحسابات المرتبطة بالعميل في محادثة واحدة مرتبة زمنياً، ليواصل فريقك من حيث توقف.", points: ["كل أرقام الواتساب والقنوات في مكان واحد", "محادثة واحدة مرتبة زمنياً لكل عميل", "تعيين للمستخدمين والأقسام", "ردود سريعة وملاحظات داخلية"], flow: ["رسالة واردة", "تعيين الموظف", "رد سريع"] },
  { id: "pbx", cat: "comms", icon: LuPhoneCall, title: "ربط السنترال والمكالمات", tagline: "Yeastar و SIP داخل ملف العميل", desc: "اربط السنترال واستقبل المكالمات وأجرِها ضمن سياق العميل، مع خيارات التوجيه والتحويل المتاحة.", points: ["ربط Yeastar وخطوط SIP", "مكالمات واتساب وماسنجر على القنوات المفعلة", "تحويل إلى موظف أو قسم", "تسجيل المكالمات عند التفعيل"], flow: ["مكالمة واردة", "توجيه", "تسجيل في الملف"] },
  { id: "booking", cat: "comms", icon: LuCalendarCheck, title: "المواعيد والحجوزات", tagline: "حجز مرتبط بالمحادثة مباشرة", desc: "نظّم الخدمات والموارد وأوقات العمل، وساعد العميل على حجز الموعد المناسب من داخل المحادثة.", points: ["التحقق من الأوقات المتاحة قبل الحجز", "تعديل الموعد أو إلغاؤه وفق الصلاحيات", "تنظيم الخدمات والموارد", "ربط كل موعد بملف العميل"], flow: ["طلب موعد", "اختيار الوقت", "تأكيد"] },
  { id: "tickets", cat: "comms", icon: LuTicket, title: "طلبات الدعم والتذاكر", tagline: "احتياجات العملاء لا تضيع", desc: "حوّل احتياج العميل إلى تذكرة أو مهمة يمكن لفريقك متابعة حالتها حتى الحل.", points: ["حالات وأولويات وتعيين", "مواعيد خدمة واضحة", "تعليقات ومرفقات", "مهام مرتبطة أو مستقلة"], flow: ["طلب دعم", "تذكرة", "حل"] },
  { id: "soli", cat: "ai", icon: LuBot, title: "المساعد الذكي Soli AI", tagline: "يرد ويلخّص ويعمل على مدار الساعة", desc: "Soli يستخدم قاعدة معرفتك ومصادرك المتصلة للرد على العملاء وتلخيص المحادثات، وفق إعداد شركتك.", points: ["ردود تلقائية على مدار الساعة", "يستند إلى قاعدة معرفتك", "تلخيص المحادثات الطويلة", "مدعوم بـ DeepSeek و Groq و OpenAI"], flow: ["سؤال العميل", "Soli يفهم", "رد فوري"] },
  { id: "proposals", cat: "ai", icon: LuFileText, title: "العروض التفاعلية الذكية", tagline: "عرض سعر احترافي في ثوانٍ", desc: "دع Soli يولّد عرض سعر تفاعلياً من تفاصيل المحادثة، وشاركه مع العميل عبر الواتساب.", points: ["توليد العرض من المحادثة", "تصميم تفاعلي يفتح من الجوال", "مشاركته عبر الواتساب", "تحويله لصفقة بضغطة زر"], flow: ["محادثة", "توليد العرض", "إرسال للعميل"] },
  { id: "security", cat: "ops", icon: LuShieldCheck, title: "عزل وأمان البيانات", tagline: "معمارية Multi-Tenant معزولة ومشفرة", desc: "بيانات كل شركة مشفرة ومعزولة تماماً، ولا يمكن لأي شركة أخرى الوصول إليها.", points: ["عزل كامل لكل شركة", "تشفير البيانات", "صلاحيات حسب الدور والفرع", "لا وصول لأي شركة أخرى"], flow: ["بيانات شركتك", "تشفير", "عزل تام"] },
  { id: "reports", cat: "ops", icon: LuChartColumn , title: "الفروع والتقارير اللحظية", tagline: "صورة كاملة لأداء كل فرع وفريق", desc: "أدر فروعك من مكان واحد وتابع الأداء ورضا العملاء بتقارير لحظية.", points: ["إدارة الفروع من منصة واحدة", "تقارير أداء لحظية", "استطلاعات رضا العملاء", "تقييم أداء الموظفين"], flow: ["نشاط الفريق", "تحليل", "تقرير لحظي"] },
  { id: "integrations", cat: "ops", icon: LuWebhook, title: "التكاملات وتطبيقات الجوال", tagline: "بيانات تجارتك بجوار المحادثة", desc: "اربط تاجر لينك والأنظمة المحاسبية المدعومة، وتابع العمل من تطبيقات iOS و Android.", points: ["تاجر لينك والأنظمة المحاسبية المدعومة", "Webhooks وواجهات API", "ربط Google Sheets", "تطبيقات iOS و Android"], flow: ["نظامك الحالي", "ربط", "بيانات في المحادثة"] },
];

const pad = (n: number) => String(n).padStart(2, "0");

export function Capabilities() {
  const [cat, setCat] = useState<Cat | "all">("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string>(CAPS[0]?.id ?? "");

  const { data: explorerBlock } = usePageBlock<FeaturesExplorerBlockData>(
    "home",
    "features_explorer",
  );

  const { title: explorerTitle, highlight: explorerHighlight } =
    splitTitleHighlight(explorerBlock?.title);

  const list = useMemo(() => {
    const term = q.trim();
    return CAPS.filter((c) => (cat === "all" || c.cat === cat) && (!term || [c.title, c.tagline, c.desc, ...c.points].some((t) => t.includes(term))));
  }, [cat, q]);

  const active = list.find((c) => c.id === open) ?? list[0];
  const activeIndex = active ? CAPS.indexOf(active) + 1 : 0;

  const pickCat = (c: Cat | "all") => {
    setCat(c);
    const first = CAPS.find((x) => c === "all" || x.cat === c);
    if (first) setOpen(first.id);
  };

  return (
    <section id="capabilities" className="relative px-4 py-28 sm:px-6 lg:px-8">
      <div aria-hidden className="absolute inset-x-0 top-24 -z-10 mx-auto h-125 max-w-5xl rounded-full bg-gradient-brand-soft opacity-70 blur-3xl" />
      {explorerBlock ? (
        <SectionHeading
          eyebrow={explorerBlock.eyebrow}
          title={explorerTitle}
          highlight={explorerHighlight}
          subtitle={explorerBlock.subtitle}
        />
      ) : (
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
          <div className="h-7 w-36 animate-pulse rounded-full bg-muted" />
          <div className="h-12 w-80 animate-pulse rounded-2xl bg-muted" />
          <div className="h-8 w-full max-w-xl animate-pulse rounded-xl bg-muted/70" />
        </div>
      )}

      <Reveal className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
        <LayoutGroup id="cap-cats">
          <div role="tablist" className="flex max-w-full flex-wrap justify-center gap-1.5 rounded-full border bg-card/80 p-1.5 shadow-card backdrop-blur">
            {CATS.map((c) => {
              const on = cat === c.id;
              const count = c.id === "all" ? CAPS.length : CAPS.filter((x) => x.cat === c.id).length;
              return (
                <button key={c.id} role="tab" aria-selected={on} onClick={() => pickCat(c.id)} className={cn("relative cursor-pointer rounded-full px-4 py-2 text-sm font-extrabold transition-colors", on ? "text-primary-foreground" : "text-muted-foreground hover:text-heading")}>
                  {on && <motion.span layoutId="cap-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} className="absolute inset-0 rounded-full bg-gradient-brand shadow-glow-primary" />}
                  <span className="relative">{c.label}</span>
                  <span className={cn("relative ms-1.5 font-en text-xs", on ? "opacity-80" : "opacity-60")}>{count}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
        <label className="relative w-full md:w-72">
          <LuSearch className="pointer-events-none absolute inset-s-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث عن قدرة… مثل: واتساب"
            aria-label="ابحث في القدرات"
            className="h-12 w-full rounded-full border bg-card ps-11 pe-4 text-sm font-semibold shadow-card outline-none transition focus:border-primary-soft focus:ring-4 focus:ring-primary-soft/60"
          />
        </label>
      </Reveal>

      <div className="mx-auto mt-10 grid max-w-7xl items-start gap-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          {list.length === 0 ? (
            <div className="rounded-3xl border border-dashed bg-card/60 p-12 text-center text-muted-foreground">
              لا توجد نتائج لـ &quot;<span className="font-bold text-heading">{q}</span>&quot; — جرّب كلمة أخرى.
            </div>
          ) : (
            <Accordion type="single" collapsible value={active?.id ?? ""} onValueChange={(v) => v && setOpen(v)} className="flex flex-col gap-3">
              <AnimatePresence initial={false} mode="popLayout">
                {list.map((c) => {
                  const Icon = c.icon;
                  const n = CAPS.indexOf(c) + 1;
                  return (
                    <motion.div key={c.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.4, ease }}>
                      <AccordionItem value={c.id} className="group overflow-hidden rounded-2xl border bg-card px-4 shadow-card transition-all duration-300 hover:border-primary-soft data-[state=open]:border-primary-soft data-[state=open]:shadow-float sm:px-5">
                        <AccordionTrigger className="gap-4 py-4 text-start hover:no-underline">
                          <span className="flex min-w-0 flex-1 items-center gap-4">
                            <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-tint text-primary transition-all duration-300 group-data-[state=open]:bg-gradient-brand group-data-[state=open]:text-primary-foreground group-data-[state=open]:shadow-glow-primary">
                              <Icon className="size-5" />
                            </span>
                            <span className="flex min-w-0 flex-col gap-1">
                              <span className="flex flex-wrap items-center gap-2">
                                <span className="font-en text-xs font-bold text-muted-foreground">{pad(n)}</span>
                                <span className="text-base font-black text-heading sm:text-lg">{c.title}</span>
                              </span>
                              <span className="text-sm font-semibold text-muted-foreground">{c.tagline}</span>
                            </span>
                          </span>
                          <span className="hidden shrink-0 rounded-full bg-teal-tint px-2.5 py-1 text-xs font-bold text-teal sm:inline md:text-[11px]">{CAT_LABEL[c.cat]}</span>
                        </AccordionTrigger>
                        <AccordionContent className="pb-5">
                          <div className="border-t pt-5">
                            <p className="text-[15px] leading-8 text-muted-foreground">{c.desc}</p>
                            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                              {c.points.map((p, i) => (
                                <motion.li key={p} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 * i, duration: 0.4, ease }} className="flex items-start gap-2.5 rounded-xl bg-background px-3 py-2.5 text-sm font-bold text-heading">
                                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-teal text-teal-foreground"><LuCheck className="size-3" strokeWidth={3} /></span>
                                  {p}
                                </motion.li>
                              ))}
                            </ul>
                            <div className="mt-4 flex flex-wrap items-center gap-2 lg:hidden">
                              {c.flow.map((f, i) => (
                                <span key={f} className="flex items-center gap-2 text-xs font-bold text-primary">
                                  <span className="rounded-full bg-primary-tint px-3 py-1.5">{f}</span>
                                  {i < c.flow.length - 1 && <LuArrowLeft className="size-3.5 text-muted-foreground" />}
                                </span>
                              ))}
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </Accordion>
          )}
        </div>

        <div className="hidden lg:sticky lg:top-28 lg:block">
          <AnimatePresence mode="wait">
            {active && <Preview key={active.id} cap={active} index={activeIndex} cta={explorerBlock?.cta} />}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Preview({ cap, index, cta }: { cap: Capability; index: number; cta?: BlockCta }) {
  const Icon = cap.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
      transition={{ duration: 0.45, ease }}
      className="beam-border relative overflow-hidden rounded-[2rem] border bg-card p-8 shadow-float"
    >
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60 mask-fade-b" />
      <div aria-hidden className="absolute -top-24 -left-24 size-72 rounded-full bg-teal-soft blur-3xl" />
      <div aria-hidden className="absolute -bottom-24 -right-24 size-72 rounded-full bg-primary-soft blur-3xl" />

      <div className="relative flex items-center justify-between">
        <span className="rounded-full bg-teal-tint px-3 py-1 text-xs font-bold text-teal">{CAT_LABEL[cap.cat]}</span>
        <span className="font-en text-sm font-bold text-muted-foreground"><span className="text-heading">{pad(index)}</span> / {pad(CAPS.length)}</span>
      </div>

      <div className="relative mx-auto my-8 grid size-44 place-items-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }} className="absolute inset-0 rounded-full border border-dashed border-primary-soft">
          <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-teal" />
          <span className="absolute top-1/2 -right-1 size-2 -translate-y-1/2 rounded-full bg-primary" />
        </motion.div>
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 16, repeat: Infinity, ease: "linear" }} className="absolute inset-5 rounded-full border border-teal-soft">
          <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-primary-light" />
        </motion.div>
        <motion.span animate={{ scale: [1, 1.5], opacity: [0.45, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }} className="absolute size-24 rounded-3xl bg-primary-soft" />
        <motion.div initial={{ scale: 0.6, rotate: -12 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 220, damping: 14 }} className="relative grid size-24 place-items-center rounded-3xl bg-gradient-brand text-primary-foreground shadow-glow-primary">
          <Icon className="size-11" strokeWidth={1.8} />
        </motion.div>
      </div>

      <div className="relative text-center">
        <h3 className="text-2xl font-black leading-snug">{cap.title}</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">{cap.desc}</p>
      </div>

      <div className="relative mt-8 rounded-2xl border bg-background/80 p-5 backdrop-blur">
        <p className="flex items-center gap-2 text-xs font-extrabold text-muted-foreground"><LuSparkles className="size-3.5 text-teal" /> كيف تعمل</p>
        <div className="mt-4 flex items-center">
          {cap.flow.map((f, i) => (
            <div key={f} className="flex flex-1 items-center last:flex-none">
              <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25 + i * 0.35, type: "spring", stiffness: 300, damping: 18 }} className="flex flex-col items-center gap-2">
                <span className={cn("grid size-10 place-items-center rounded-full font-en text-sm font-black", i === cap.flow.length - 1 ? "bg-teal text-teal-foreground shadow-glow-teal" : "border bg-card text-primary")}>
                  {i === cap.flow.length - 1 ? <LuCheck className="size-4" strokeWidth={3} /> : i + 1}
                </span>
                <span className="whitespace-nowrap text-xs font-bold text-heading">{f}</span>
              </motion.div>
              {i < cap.flow.length - 1 && (
                <div className="relative mx-2 mb-6 h-0.5 flex-1 overflow-hidden rounded-full bg-border">
                  <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.4 + i * 0.35, duration: 0.5, ease }} className="absolute inset-0 origin-right bg-gradient-brand" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {cta?.label && (
        <a href={cta.url || "/register"} className="group relative mt-6 flex items-center justify-center gap-2 text-sm font-extrabold text-primary">
          {cta.label} <LuArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
        </a>
      )}
    </motion.div>
  );
}