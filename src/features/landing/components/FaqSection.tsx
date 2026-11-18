import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/Reveal.client";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { LANDING_FAQS } from "@/features/landing/data/faq";

export function FaqSection() {
  return (
    <section id="faq" className="px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="الأسئلة الشائعة"
        title="كل ما تود معرفته عن"
        highlight="منصة سيلزواي"
      />
      <Reveal className="mx-auto mt-12 max-w-3xl">
        <Accordion
          type="single"
          collapsible
          defaultValue="0"
          className="flex flex-col gap-3"
        >
          {LANDING_FAQS.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={String(index)}
              className="overflow-hidden rounded-2xl border bg-card px-6 shadow-card transition-shadow data-[state=open]:shadow-float"
            >
              <AccordionTrigger className="py-5 text-start text-base font-extrabold text-heading hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-8 text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}
