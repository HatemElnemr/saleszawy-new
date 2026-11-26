"use client";

import { useQuery } from "@tanstack/react-query";
import { getDocsTree, queryKeys } from "@/lib/api";

export function useDocsTree() {
  return useQuery({
    queryKey: queryKeys.docs.tree,
    queryFn: ({ signal }) => getDocsTree({ signal }),
    staleTime: 1000 * 60 * 10,
  });
}
