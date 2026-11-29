import type {
  FeatureCategoryDto,
  FeatureDto,
} from "@/features/features/types";

export interface BlockCta {
  label: string;
  url: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface HeroBlockData {
  badge_label: string;
  badge_text: string;
  title: string;
  description: string;
  primary_cta: BlockCta;
  secondary_cta: BlockCta;
  note: string;
  stats: StatItem[];
}

export interface PartnersItems {
  id: number;
  name: string;
  url: string | null;
  logo: string | null;
}

export interface PartnersBlockData {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: PartnersItems[];
}

export interface ProblemSolutionBlockData {
  eyebrow: string;
  title: string;
  subtitle: string;
  before_label: string;
  after_label: string;
  after_title: string;
  before_title: string;
  points: string[];
  before_points: string[];
  before_bubbles: string[];
}

export interface ShowcaseItem {
  title: string;
  description: string;
  points: string[];
}

export interface ShowcaseBlockData {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: ShowcaseItem[];
  footer_text: string;
  footer_cta: BlockCta;
}

export interface FeaturesExplorerBlockData {
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: BlockCta;
  categories: FeatureCategoryDto[];
  items: FeatureDto[];
}

export interface PbxBlockData {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
}

export interface StepItem {
  title: string;
  description: string;
}

export interface StepsBlockData {
  eyebrow: string;
  title: string;
  steps: StepItem[];
}

export interface StatsBlockData {
  items: StatItem[];
}

export interface ComparisonRow {
  feature: string;
  us: string;
  them: string;
}

export interface ComparisonBlockData {
  eyebrow: string;
  title: string;
  feature_label: string;
  us_label: string;
  them_label: string;
  rows: ComparisonRow[];
}

export interface PricingBlockData {
  eyebrow: string;
  title: string;
  subtitle: string;
  monthly_label: string;
  yearly_label: string;
  yearly_badge: string;
}

export interface IntegrationsBlockData {
  eyebrow: string;
  title: string;
  items: Array<{
    id: number;
    title: string;
    slug: string;
    description: string;
    tags: string[];
    icon: string;
  }>;
}

export interface FaqItem {
  question: string;
  answer: string;
  group?: string;
}

export interface FaqBlockData {
  eyebrow: string;
  title: string;
  group?: string;
  items: FaqItem[];
}

export interface BlogBlockData {
  eyebrow: string;
  title: string;
  limit?: number;
}

export interface AboutHighlight {
  title: string;
  text: string;
}

export interface AboutBlockData {
  eyebrow: string;
  title: string;
  description: string;
  highlights: AboutHighlight[];
}

export interface AboutPageBlockData extends AboutBlockData {
  highlights: Array<AboutHighlight & { icon: string }>;
  mission: {
    title: string;
    description: string;
  };
  vision: {
    title: string;
    description: string;
  };
}

export interface ContactBlockData {
  eyebrow: string;
  title: string;
  whatsapp_label: string;
  whatsapp_number: string;
  whatsapp_url: string;
  privacy_note: string;
  form_title: string;
  submit_label: string;
  points: string[];
  form_badge: string;
  name_label: string;
  name_placeholder: string;
  phone_label: string;
  phone_placeholder: string;
  message_label: string;
  message_placeholder: string;
}

export interface CtaBlockData {
  title: string;
  subtitle: string;
  primary_cta: BlockCta;
  secondary_cta: BlockCta;
}

export interface PageBlockRecord<TData> {
  id: number;
  key: string;
  type: string;
  data: TData;
}

export interface PageBlockEnvelope<TData> {
  success: boolean;
  message: string;
  data: PageBlockRecord<TData> | TData;
  meta?: Record<string, unknown>;
}
