import { getApi } from "./axios.client";
import type { AxiosRequestOptions } from "@/types/api";
import type { PlanApiDto } from "@/types/plan";

export async function getPlans(
  currency = "EGP",
  options: AxiosRequestOptions = {}
): Promise<PlanApiDto[]> {
  return getApi<PlanApiDto[]>("/plans", {
    ...options,
    params: {
      currency,
      ...options.params,
    },
  });
}