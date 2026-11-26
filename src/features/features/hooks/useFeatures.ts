"use client";

import { useQuery } from "@tanstack/react-query";
import { getFeatures, queryKeys } from "@/lib/api";
import type { FeatureGroup } from "@/features/features/types";

export function useFeatures(group: FeatureGroup) {
  return useQuery({
    queryKey: queryKeys.features.byGroup(group),
    queryFn: ({ signal }) => getFeatures(group, { signal }),
    staleTime: 1000 * 60 * 10,
  });
}
