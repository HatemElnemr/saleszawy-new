"use client";

import { useQuery } from "@tanstack/react-query";
import { getPublishedFeature, queryKeys } from "@/lib/api";

export function usePublishedFeature(slug: string) {
  return useQuery({
    queryKey: queryKeys.features.detail(slug),
    queryFn: ({ signal }) => getPublishedFeature(slug, { signal }),
    enabled: Boolean(slug),
    staleTime: 1000 * 60 * 10,
  });
}
