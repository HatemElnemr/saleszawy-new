import { fetchApi } from "./client";
import type { FaqApiDto } from "@/types/faq";

export async function getFaqs(): Promise<FaqApiDto[]> {
  return fetchApi<FaqApiDto[]>("/faqs", {
    next: { revalidate: 86400 },
  });
}
