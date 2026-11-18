import Image from "next/image";
import { LuArrowLeft, LuClock } from "react-icons/lu";
import blogImg from "@/assets/blogImg.jpg";
import { Reveal } from "@/components/motion/Reveal.client";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function BlogPreviewSection() {
  return (
    <section id="blog" className="px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="مدونة سيلزواي وأسرار المبيعات"
        tone="teal"
        title="استراتيجيات حديثة"
        highlight="لمضاعفة إيرادات شركتك"
      />
      <Reveal className="mx-auto mt-14 max-w-6xl">
        <article className="group grid overflow-hidden rounded-[2rem] border bg-card shadow-card transition-shadow hover:shadow-float md:grid-cols-2">
          <div className="relative overflow-hidden">
            <Image
              src={blogImg}
              alt="محادثات واتساب ونمو المبيعات"
              width={1280}
              height={800}
              loading="lazy"
              className="h-full min-h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12">
            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="rounded-full bg-teal-tint px-3 py-1 text-teal">
                مبيعات B2B
              </span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <LuClock className="size-3.5" /> قراءة سريعة
              </span>
            </div>
            <h3 className="mt-5 text-2xl font-black leading-snug md:text-3xl">
              دليلك الشامل لزيادة مبيعات B2B عبر الواتساب دون التعرض للحظر
            </h3>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              تعرف على المعادلة الذهبية لمراسلة آلاف العملاء المحتملين عبر
              الواتساب وأتمتة مسارات التحويل.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-primary">
              اقرأ المقال{" "}
              <LuArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            </span>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
