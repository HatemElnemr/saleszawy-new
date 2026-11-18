import type { ComponentType } from "react";

export interface PricingPlan {
  id?: number | string;
  name: string;
  icon?: ComponentType<{ className?: string }>;
  desc: string;
  monthly: number;
  annual: number;
  seats: string;
  leads: string;
  cta: string;
  href: string;
  featured?: boolean;
  note?: string;
  features?: string[];
}

export interface PlanApiDto {
  id: string | number;
  name: string;
  description: string;
  price_monthly: number;
  price_annual: number;
  seats_limit: number;
  leads_limit: number;
  is_featured: boolean;
  features: string[];
}
