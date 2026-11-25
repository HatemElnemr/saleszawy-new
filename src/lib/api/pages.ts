import { getApi } from "./axios.client";
import type { AxiosRequestOptions } from "@/types/api";
import type { PageBlockEnvelope, PageBlockRecord } from "@/types/page-block";

function isPageBlockRecord<TData>(
  value: unknown
): value is PageBlockRecord<TData> {
  return (
    typeof value === "object" &&
    value !== null &&
    "data" in value &&
    typeof (value as PageBlockRecord<TData>).data === "object" &&
    (value as PageBlockRecord<TData>).data !== null
  );
}

export async function getPageBlock<TData>(
  slug: string,
  blockKey: string,
  options: AxiosRequestOptions = {}
): Promise<TData> {
  const encodedSlug = encodeURIComponent(slug);
  const encodedKey = encodeURIComponent(blockKey);

  const response = await getApi<
    PageBlockEnvelope<TData> | PageBlockRecord<TData> | TData
  >(`/pages/${encodedSlug}/blocks/${encodedKey}`, options);

  const outer =
    typeof response === "object" && response !== null && "data" in response
      ? (response as PageBlockEnvelope<TData>).data
      : response;

  if (isPageBlockRecord<TData>(outer)) {
    return outer.data;
  }

  return outer as TData;
}
