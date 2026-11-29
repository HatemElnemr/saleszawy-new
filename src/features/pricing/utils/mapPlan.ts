import type { PlanApiDto } from "@/types/plan";
import type { PlanIconName, PricingPlan } from "../types";

const ICON_SEQUENCE: PlanIconName[] = ["rocket", "gem", "crown"];

export function mapPlanDtoToPricingPlan(
  dto: PlanApiDto,
  index: number,
): PricingPlan {
  const iconName =
    dto.slug === "diamond"
      ? "gem"
      : dto.slug === "full-option"
        ? "crown"
        : ICON_SEQUENCE[index % ICON_SEQUENCE.length];

  const salesUsers = dto.limits?.sales_users ?? 1;
  const leads = dto.limits?.leads ?? 0;

  return {
    id: String(dto.id),
    name: dto.name,
    iconName,
    desc: dto.description,
    monthly: dto.price?.monthly ?? 0,
    annual: dto.price?.yearly ?? 0,
    currency: dto.price?.currency ?? "EGP",
    seats: `حتى ${salesUsers} ${salesUsers === 1 ? "موظف مبيعات" : "موظفي مبيعات"}`,
    leads: `حتى ${leads.toLocaleString("en-US")} عميل محتمل`,
    cta: dto.cta?.label || "اشترك الآن",
    href:
      dto.cta?.url || `https://saleszawy.com/register-company?plan=${dto.id}`,
    featured: Boolean(dto.is_featured),
    badge: dto.badge,
    features: dto.features ?? [],
  };
}
