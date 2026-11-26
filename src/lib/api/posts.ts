import { getApi } from "./axios.client";
import type { AxiosRequestOptions } from "@/types/api";
import type { PostApiDto } from "@/types/post";

export async function getPostBySlug(
  slug: string,
  options: AxiosRequestOptions = {}
): Promise<PostApiDto> {
  return getApi<PostApiDto>(`/posts/${encodeURIComponent(slug)}`, options);
}
