"use client";

import { useQuery } from "@tanstack/react-query";
import { getPageBlock, queryKeys } from "@/lib/api";

interface UsePageBlockOptions {
  enabled?: boolean;
}

export function usePageBlock<TData>(
  slug: string,
  blockKey: string,
  options: UsePageBlockOptions = {},
) {
  const { enabled = true } = options;

  return useQuery({
    queryKey: queryKeys.pages.block(slug, blockKey),
    queryFn: ({ signal }) => getPageBlock<TData>(slug, blockKey, { signal }),
    staleTime: 1000 * 60 * 10,
    enabled: Boolean(slug && blockKey) && enabled,
  });
}
