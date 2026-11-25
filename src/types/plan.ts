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
  badge?: string | null;
  currency?: string;
  note?: string;
  features?: string[];
}

export interface PlanApiDto {
  id: number | string;
  name: string;
  slug: string;
  description: string;
  price: {
    monthly: number;
    yearly: number;
    currency: string;
  };
  trial_days: number;
  limits: {
    sales_users: number;
    leads: number;
  };
  features: string[];
  is_featured: boolean;
  badge: string | null;
  cta: {
    label: string;
    url: string;
  };
}
