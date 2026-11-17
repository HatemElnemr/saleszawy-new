import { SectionHeading, Reveal, SpotlightCard } from "./primitives";
import { 
  LuCreditCard, 
  LuDatabase, 
  LuShoppingBag 
} from "react-icons/lu";

const ITEMS = [
  { i: LuDatabase, t: "تكامل أنظمة ERP والمحاسبة", d: "ربط المبيعات والمخزون والفواتير مع الأنظمة المحاسبية وسراج وكريستال.", tags: ["سراج", "كريستال", "ERP"] },
  { i: LuShoppingBag, t: "منصة تاجر Link للتجارة الإلكترونية", d: "مزامنة الطلبات والمخزون التلقائية بجوار محادثة العميل على الواتساب.", tags: ["طلبات", "مخزون", "واتساب"] },
  { i: LuCreditCard, t: "بوابات الدفع الإلكتروني: يسر باي و Stripe", d: "إنشاء روابط دفع فورية وإرسالها للعميل داخل غرفة الصفقات المباشرة.", tags: ["يسر باي", "Stripe", "روابط دفع"] },
];

export function Integrations() {
  return (
    <section id="products" className="px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="منظومة الحلول المترابطة" tone="teal" title="تكاملات وحلول متكاملة" highlight="لاحتياجات أعمالك" />
      <div className="mx-auto mt-14 grid max-w-7xl gap-5 md:grid-cols-3">
        {ITEMS.map((it, i) => (
          <Reveal key={it.t} delay={i * 0.1}>
            <SpotlightCard className="group h-full p-8">
              <div className="flex items-start justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-gradient-brand-soft text-primary ring-1 ring-primary-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <it.i className="size-7" />
                </span>
              </div>
              <h3 className="mt-6 text-xl font-black leading-snug">{it.t}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{it.d}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {it.tags.map((t) => (
                  <span key={t} className="rounded-full border bg-background px-3 py-1 text-xs font-bold text-muted-foreground">{t}</span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}