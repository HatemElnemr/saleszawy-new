"use client";

import { useQuery } from "@tanstack/react-query";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/Reveal.client";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getFaqs, queryKeys } from "@/lib/api";
import { usePageBlock } from "@/features/landing/hooks/usePageBlock";
import { splitTitleHighlight } from "@/features/landing/utils/heading";
import type { FaqBlockData } from "@/types/page-block";

export function FaqSection() {
  const { data: faqBlock, isLoading: blockLoading } =
    usePageBlock<FaqBlockData>("home", "faq");

  const {
    data: faqsData,
    isLoading: faqsLoading,
    isError: faqsFailed,
  } = useQuery({
    queryKey: queryKeys.faqs.list(faqBlock?.group),
    queryFn: ({ signal }) =>
      getFaqs({
        params: faqBlock?.group ? { group: faqBlock.group } : undefined,
        signal,
      }),
    enabled: !blockLoading,
    staleTime: 1000 * 60 * 10,
    retry: false,
  });

  const faqs = Array.isArray(faqsData) ? faqsData : [];
  const { title, highlight } = splitTitleHighlight(faqBlock?.title, 2);

  return (
    <section id="faq" className="px-4 py-24 sm:px-6 lg:px-8">
      {blockLoading && !faqBlock ? (
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
          <div className="h-7 w-32 animate-pulse rounded-full bg-muted" />
          <div className="h-12 w-80 animate-pulse rounded-2xl bg-muted" />
        </div>
      ) : faqBlock ? (
        <SectionHeading
          eyebrow={faqBlock.eyebrow}
          title={title}
          highlight={highlight}
        />
      ) : null}

      <Reveal className="mx-auto mt-12 max-w-3xl">
        {faqsLoading ? (
          <div className="flex flex-col gap-3">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="h-18 animate-pulse rounded-2xl border bg-card/70"
              />
            ))}
          </div>
        ) : faqsFailed ? (
          <div className="rounded-2xl border border-dashed bg-card/60 p-8 text-center text-sm text-muted-foreground">
            تعذر تحميل الأسئلة الشائعة حالياً.
          </div>
        ) : faqs.length > 0 ? (
          <Accordion
            type="single"
            collapsible
            defaultValue="0"
            className="flex flex-col gap-3"
          >
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.id ?? `${faq.question}-${index}`}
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
        ) : (
          <div className="rounded-2xl border border-dashed bg-card/60 p-8 text-center text-sm text-muted-foreground">
            لا توجد أسئلة شائعة متاحة حالياً.
          </div>
        )}
      </Reveal>
    </section>
  );
}
