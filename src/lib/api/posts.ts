import { getApi } from "./axios.client";
import type { AxiosRequestOptions, PaginatedResponse } from "@/types/api";
import type { PostApiDto } from "@/types/post";

export interface GetPostsParams {
  category?: string;
  page?: number;
  limit?: number;
}

export async function getPosts(
  { category, page = 1, limit }: GetPostsParams = {},
  options: AxiosRequestOptions = {}
): Promise<PaginatedResponse<PostApiDto> | PostApiDto[]> {
  return getApi<PaginatedResponse<PostApiDto> | PostApiDto[]>("/posts", {
    ...options,
    params: {
      ...(category && category !== "all" ? { category } : {}),
      ...(limit ? { limit } : {}),
      page,
      ...options.params,
    },
  });
}

export async function getPostBySlug(
  slug: string,
  options: AxiosRequestOptions = {}
): Promise<PostApiDto> {
  return getApi<PostApiDto>(`/posts/${encodeURIComponent(slug)}`, options);
}
