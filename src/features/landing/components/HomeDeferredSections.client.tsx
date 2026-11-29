"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { LazyViewport } from "@/components/motion/LazyViewport.client";

type HomeSectionName =
  | "beforeAfter"
  | "comparison"
  | "capabilities"
  | "integrations"
  | "steps"
  | "logos"
  | "blog"
  | "faq"
  | "about"
  | "pricing"
  | "contact";

const SECTION_IDS: Partial<Record<HomeSectionName, string>> = {
  comparison: "comparison",
  capabilities: "capabilities",
  integrations: "products",
  steps: "how-it-works",
  blog: "blog",
  faq: "faq",
  about: "about",
  pricing: "pricing",
  contact: "contact",
};

const SECTION_HEIGHTS: Record<HomeSectionName, string> = {
  beforeAfter: "min-h-[48rem] lg:min-h-[42rem]",
  comparison: "min-h-[40rem]",
  capabilities: "min-h-[54rem]",
  integrations: "min-h-[36rem]",
  steps: "min-h-[48rem] lg:min-h-[34rem]",
  logos: "min-h-[13rem]",
  blog: "min-h-[36rem]",
  faq: "min-h-[36rem]",
  about: "min-h-[34rem]",
  pricing: "min-h-[50rem]",
  contact: "min-h-[42rem]",
};

const SECTION_CONTENT_HEIGHTS: Record<HomeSectionName, string> = {
  beforeAfter: "h-72 sm:h-80",
  comparison: "h-72",
  capabilities: "h-96",
  integrations: "h-64",
  steps: "h-80",
  logos: "h-12",
  blog: "h-72",
  faq: "h-64",
  about: "h-56",
  pricing: "h-80",
  contact: "h-72",
};

function SectionPlaceholder({
  section,
  id,
}: {
  section: HomeSectionName;
  id?: string;
}) {
  return (
    <div
      id={id}
      aria-hidden="true"
      className="w-full px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-3">
          <div className="h-3 w-28 animate-pulse rounded-full bg-teal/15" />
          <div className="h-8 w-64 max-w-full animate-pulse rounded-xl bg-muted" />
        </div>
        <div
          className={`mx-auto mt-8 max-w-5xl animate-pulse rounded-3xl border bg-card/50 ${SECTION_CONTENT_HEIGHTS[section]}`}
        />
      </div>
    </div>
  );
}

const sections: Record<HomeSectionName, ComponentType> = {
  beforeAfter: dynamic(
    () => import("./BeforeAfter.client").then((module) => module.BeforeAfter),
    {
      loading: () => <SectionPlaceholder section="beforeAfter" />,
    },
  ),
  comparison: dynamic(
    () =>
      import("./ComparisonSection").then((module) => module.Comparison),
    {
      loading: () => (
        <SectionPlaceholder section="comparison" id={SECTION_IDS.comparison} />
      ),
    },
  ),
  capabilities: dynamic(
    () =>
      import("./Capabilities.client").then((module) => module.Capabilities),
    {
      loading: () => (
        <SectionPlaceholder
          section="capabilities"
          id={SECTION_IDS.capabilities}
        />
      ),
    },
  ),
  integrations: dynamic(
    () =>
      import("./IntegrationsSection").then((module) => module.Integrations),
    {
      loading: () => (
        <SectionPlaceholder
          section="integrations"
          id={SECTION_IDS.integrations}
        />
      ),
    },
  ),
  steps: dynamic(
    () => import("./Steps.client").then((module) => module.Steps),
    {
      loading: () => (
        <SectionPlaceholder section="steps" id={SECTION_IDS.steps} />
      ),
    },
  ),
  logos: dynamic(
    () => import("./LogosSection").then((module) => module.Logos),
    {
      loading: () => <SectionPlaceholder section="logos" />,
    },
  ),
  blog: dynamic(
    () =>
      import("./BlogPreviewSection").then(
        (module) => module.BlogPreviewSection,
      ),
    {
      loading: () => (
        <SectionPlaceholder section="blog" id={SECTION_IDS.blog} />
      ),
    },
  ),
  faq: dynamic(
    () => import("./FaqSection").then((module) => module.FaqSection),
    {
      loading: () => <SectionPlaceholder section="faq" id={SECTION_IDS.faq} />,
    },
  ),
  about: dynamic(
    () => import("./AboutSection").then((module) => module.AboutSection),
    {
      loading: () => (
        <SectionPlaceholder section="about" id={SECTION_IDS.about} />
      ),
    },
  ),
  pricing: dynamic(
    () => import("./PricingSection").then((module) => module.Pricing),
    {
      loading: () => (
        <SectionPlaceholder section="pricing" id={SECTION_IDS.pricing} />
      ),
    },
  ),
  contact: dynamic(
    () =>
      import("./ContactSection").then((module) => module.ContactSection),
    {
      loading: () => (
        <SectionPlaceholder section="contact" id={SECTION_IDS.contact} />
      ),
    },
  ),
};

export function HomeDeferredSection({
  section,
}: {
  section: HomeSectionName;
}) {
  const Section = sections[section];

  return (
    <LazyViewport
      id={SECTION_IDS[section]}
      className={SECTION_HEIGHTS[section]}
      fallback={<SectionPlaceholder section={section} />}
    >
      <Section />
    </LazyViewport>
  );
}
