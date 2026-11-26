"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPlans, queryKeys } from "@/lib/api";
import { mapPlanDtoToPricingPlan } from "@/features/pricing/utils/mapPlan";

export function usePricingPlans(currency = "EGP") {
  const query = useQuery({
    queryKey: queryKeys.plans.byCurrency(currency),
    queryFn: ({ signal }) => getPlans(currency, { signal }),
    staleTime: 1000 * 60 * 10,
  });

  const plans = useMemo(
    () => query.data?.map((dto, index) => mapPlanDtoToPricingPlan(dto, index)) ?? [],
    [query.data],
  );

  return {
    plans,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
  };
}
