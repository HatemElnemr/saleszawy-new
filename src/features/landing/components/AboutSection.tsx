import {
  LuHeadset,
  LuLock,
  LuServerCog,
} from "react-icons/lu";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Reveal } from "@/components/motion/Reveal.client";

export function AboutSection() {
  return (
    <section id="about" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>عن سيلزواي وخبرة الأنظمة</Eyebrow>
          <h2 className="mt-6 text-3xl font-black leading-[1.3] sm:text-4xl md:text-5xl">
            خبرة متراكمة في تطوير{" "}
            <span className="text-gradient-brand">الاتصالات وبرمجيات الأعمال</span>
          </h2>
          <p className="mt-6 text-base leading-8 text-muted-foreground md:text-lg">
            تُطوّر منظومة سيلزواي وفق أعلى المعايير الهندسية لتوفير نظام CRM
            متكامل يربط المبيعات بالمحادثات اليومية. يتيح النظام بيئة عمل آمنة،
            أدواراً وصلاحيات دقيقة لكل موظف، وتحليلات مالية لحظية.
          </p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {[
            { icon: LuLock, title: "حماية وتشفير تام", detail: "256-bit SSL" },
            {
              icon: LuServerCog,
              title: "خوادم سحابية عالية الاعتمادية",
              detail: "بنية معزولة Multi-Tenant",
            },
            {
              icon: LuHeadset,
              title: "دعم فني ومستشارون متفرغون",
              detail: "معك في كل خطوة",
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1}>
              <div className="flex items-center gap-5 rounded-3xl border bg-card p-6 shadow-card transition-all hover:-translate-x-1 hover:shadow-float">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground shadow-glow-primary">
                  <item.icon className="size-6" />
                </span>
                <div>
                  <h3 className="text-lg font-black">{item.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
