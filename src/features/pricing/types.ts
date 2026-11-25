export type PlanIconName = "rocket" | "gem" | "crown";

export interface PricingPlan {
  id: string;
  name: string;
  iconName: PlanIconName;
  desc: string;
  monthly: number;
  annual: number;
  seats: string;
  leads: string;
  cta: string;
  href: string;
  featured?: boolean;
  badge?: string | null;
  currency?: string;
  note?: string;
  features?: string[];
}
