"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getPageBlock, queryKeys } from "@/lib/api";

// Keep in sync with the deferred sections rendered by `(marketing)/page.tsx`.
const HOME_BLOCK_KEYS = [
  "hero",
  "problem_solution",
  "comparison",
  "features_explorer",
  "pbx",
  "integrations",
  "steps",
  "partners",
  "blog",
  "faq",
  "about",
  "pricing",
  "contact",
] as const;

export function HomeBlockPrefetcher() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const prefetchBlocks = () => {
      for (const blockKey of HOME_BLOCK_KEYS) {
        void queryClient.prefetchQuery({
          queryKey: queryKeys.pages.block("home", blockKey),
          queryFn: ({ signal }) => getPageBlock("home", blockKey, { signal }),
          staleTime: 1000 * 60 * 10,
        });
      }
    };

    if (typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(prefetchBlocks, { timeout: 1500 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timeoutId = window.setTimeout(prefetchBlocks, 0);
    return () => window.clearTimeout(timeoutId);
  }, [queryClient]);

  return null;
}
