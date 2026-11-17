import { Reveal } from "./primitives";
import { 
  LuBuilding2, 
  LuGraduationCap, 
  LuLandmark, 
  LuShoppingBag, 
  LuTruck 
} from "react-icons/lu";

const LOGOS = [
  { n: "مجموعة الأفق للتقنية", i: LuBuilding2 },
  { n: "متجر الريان العالمي", i: LuShoppingBag },
  { n: "وسام الشحن والخدمات", i: LuTruck },
  { n: "عقارات المسار الفاخرة", i: LuLandmark },
  { n: "أكاديمية التعلم التفاعلي", i: LuGraduationCap },
];

export function Logos() {
  const row = [...LOGOS, ...LOGOS];
  return (
    <section className="relative border-y bg-card/60 py-14 backdrop-blur">
      <Reveal className="mx-auto max-w-3xl px-4 text-center">
        <p className="text-xs font-extrabold tracking-wide text-teal">ثقة وشركاء النجاح</p>
        <h2 className="mt-2 text-xl font-black sm:text-2xl">شركات ومؤسسات تعتمد على سيلزواي يومياً</h2>
        <p className="mt-2 text-sm text-muted-foreground">متاجر، شركات عقارية، شحن، وتطوير من مختلف الدول والمناطق تدار مبيعاتها عبر المنظومة.</p>
      </Reveal>
      <div className="mask-fade-x relative mt-10 overflow-hidden">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {[...row, ...row].map((l, idx) => (
            <div key={idx} className="flex shrink-0 items-center gap-3 rounded-2xl border bg-card px-6 py-4 text-muted-foreground shadow-card transition-colors hover:text-primary">
              <l.i className="size-6" strokeWidth={1.8} />
              <span className="text-base font-extrabold">{l.n}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}