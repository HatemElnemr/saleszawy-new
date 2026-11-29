import { getApi } from "./axios.client";
import type { AxiosRequestOptions } from "@/types/api";
import type { PostApiDto, PostsListResponse } from "@/types/post";

export async function getPosts(
  options: AxiosRequestOptions & { category?: string } = {},
): Promise<PostsListResponse> {
  const { category, ...requestOptions } = options;
  return getApi<PostsListResponse>("/posts", {
    ...requestOptions,
    params: {
      ...requestOptions.params,
      ...(category ? { "filter[category]": category } : {}),
    },
  });
}

export async function getPostBySlug(
  slug: string,
  options: AxiosRequestOptions = {}
): Promise<PostApiDto> {
  return getApi<PostApiDto>(`/posts/${encodeURIComponent(slug)}`, options);
}
