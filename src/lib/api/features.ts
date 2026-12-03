import { getApi } from "./axios.client";
import type { AxiosRequestOptions } from "@/types/api";
import type {
  FeatureGroup,
  FeatureDto,
  FeaturesResponse,
} from "@/features/features/types";

export function getFeatures(
  group: FeatureGroup,
  options: AxiosRequestOptions = {},
): Promise<FeaturesResponse> {
  return getApi<FeaturesResponse>("/features", {
    ...options,
    params: {
      ...options.params,
      "filter[group]": group,
    },
  });
}

export function getPublishedFeature(
  slug: string,
  options: AxiosRequestOptions = {},
): Promise<FeatureDto> {
  return getApi<FeatureDto>(`/features/${encodeURIComponent(slug)}`, options);
}
