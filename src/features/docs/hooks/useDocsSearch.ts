"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys, searchDocs } from "@/lib/api";

export function useDocsSearch(query: string) {
  const normalizedQuery = query.trim();

  return useQuery({
    queryKey: queryKeys.docs.search(normalizedQuery),
    queryFn: ({ signal }) => searchDocs(normalizedQuery, { signal }),
    enabled: normalizedQuery.length >= 2,
    staleTime: 1000 * 60,
  });
}
