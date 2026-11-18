import { fetchApi } from "./client";
import type { PlanApiDto } from "@/types/plan";

export async function getPlans(currency = "EGP"): Promise<PlanApiDto[]> {
  return fetchApi<PlanApiDto[]>("/plans", {
    params: { currency },
    next: { revalidate: 3600 },
  });
}
