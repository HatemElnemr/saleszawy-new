"use client";

import { useQuery, type NonFunctionGuard } from "@tanstack/react-query";
import { getPageBlock, queryKeys } from "@/lib/api";

interface UsePageBlockOptions<TData> {
  fallbackData?: NonFunctionGuard<TData>;
  enabled?: boolean;
}

export function usePageBlock<TData>(
  slug: string,
  blockKey: string,
  options: UsePageBlockOptions<TData> = {}
) {
  const { fallbackData, enabled = true } = options;

  return useQuery({
    queryKey: queryKeys.pages.block(slug, blockKey),
    queryFn: ({ signal }) => getPageBlock<TData>(slug, blockKey, { signal }),
    ...(fallbackData !== undefined ? { placeholderData: fallbackData } : {}),
    staleTime: 1000 * 60 * 10,
    enabled: Boolean(slug && blockKey) && enabled,
  });
}
