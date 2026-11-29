"use client";

import { useQuery } from "@tanstack/react-query";
import { getPosts, queryKeys } from "@/lib/api";

export function usePosts(category?: string) {
  return useQuery({
    queryKey: queryKeys.posts.list({ category }),
    queryFn: ({ signal }) => getPosts({ category, signal }),
    staleTime: 1000 * 60 * 5,
  });
}
