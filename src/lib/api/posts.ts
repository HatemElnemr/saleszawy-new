import { getApi } from "./axios.client";
import type { AxiosRequestOptions, PaginatedResponse } from "@/types/api";
import type { PostApiDto } from "@/types/post";

export interface GetPostsParams {
  category?: string;
  page?: number;
}

export async function getPosts(
  { category, page = 1 }: GetPostsParams = {},
  options: AxiosRequestOptions = {}
): Promise<PaginatedResponse<PostApiDto>> {
  return getApi<PaginatedResponse<PostApiDto>>("/posts", {
    ...options,
    params: {
      ...(category && category !== "all" ? { category } : {}),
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