import { CountUp } from "@/components/motion/CountUp.client";
import { Reveal } from "@/components/motion/Reveal.client";
import { LANDING_STATS } from "@/features/landing/data/stats";

export function StatsBand() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-brand p-px shadow-glow-primary">
        <div className="relative grid grid-cols-2 gap-px overflow-hidden rounded-[calc(2.5rem-1px)] bg-gradient-brand lg:grid-cols-4">
          <div className="absolute inset-0 bg-grid opacity-30 [mask-image:none]" />
          {LANDING_STATS.map((stat) => (
            <div key={stat.label} className="relative px-6 py-10 text-center text-primary-foreground sm:py-12">
              <div className="text-5xl font-black sm:text-6xl">
                <CountUp
                  to={stat.value}
                  decimals={stat.decimals}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
                {stat.unit && <span className="text-3xl">{stat.unit}</span>}
              </div>
              <p className="mt-3 text-sm font-bold opacity-90">{stat.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}