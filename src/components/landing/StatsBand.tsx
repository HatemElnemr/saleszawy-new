import { CountUp, Reveal } from "./primitives";

export function StatsBand() {
  const stats = [
    { v: <CountUp to={4} suffix="+" />, l: "قنوات تواصل في صندوق موحد" },
    { v: <CountUp to={99.9} decimals={1} suffix="%" />, l: "استقرار الخدمة والبنية السحابية" },
    { v: <CountUp to={3} />, l: "محركات ذكاء اصطناعي مدمجة" },
    { v: <><CountUp to={3} /> <span className="text-3xl">أيام</span></>, l: "تجربة مجانية بكامل الميزات" },
  ];
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-brand p-px shadow-glow-primary">
        <div className="relative grid grid-cols-2 gap-px overflow-hidden rounded-[calc(2.5rem-1px)] bg-gradient-brand lg:grid-cols-4">
          <div className="absolute inset-0 bg-grid opacity-30 [mask-image:none]" />
          {stats.map((s) => (
            <div key={s.l} className="relative px-6 py-10 text-center text-primary-foreground sm:py-12">
              <div className="text-5xl font-black sm:text-6xl">{s.v}</div>
              <p className="mt-3 text-sm font-bold opacity-90">{s.l}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}