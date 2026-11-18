import { fetchApi } from "./client";
import type { PaginatedResponse } from "@/types/api";
import type { PostApiDto } from "@/types/post";

export async function getPosts(category?: string, page = 1): Promise<PaginatedResponse<PostApiDto>> {
  return fetchApi<PaginatedResponse<PostApiDto>>("/posts", {
    params: {
      ...(category && { category }),
      page: String(page),
    },
    next: { revalidate: 1800 },
  });
}

export async function getPostBySlug(slug: string): Promise<PostApiDto> {
  return fetchApi<PostApiDto>(`/posts/${slug}`, {
    next: { revalidate: 3600 },
  });
}
