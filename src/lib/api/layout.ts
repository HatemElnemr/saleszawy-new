import { getApi } from "./axios.client";
import type { AxiosRequestOptions } from "@/types/api";
import type { LayoutConfigResponse } from "@/types/layout";

export async function getLayoutConfig(
  options: AxiosRequestOptions = {}
): Promise<LayoutConfigResponse> {
  return getApi<LayoutConfigResponse>("/layout", options);
}