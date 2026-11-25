import { getApi } from "./axios.client";
import type { AxiosRequestOptions } from "@/types/api";
import type { FaqApiDto } from "@/types/faq";

export async function getFaqs(
  options: AxiosRequestOptions = {}
): Promise<FaqApiDto[]> {
  return getApi<FaqApiDto[]>("/faqs", options);
}