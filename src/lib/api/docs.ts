import { getApi } from "./axios.client";
import type { AxiosRequestOptions } from "@/types/api";
import type {
  DocsArticle,
  DocsSearchResult,
  DocsTreeSection,
} from "@/types/docs";

export function getDocsTree(
  options: AxiosRequestOptions = {},
): Promise<DocsTreeSection[]> {
  return getApi<DocsTreeSection[]>("/docs/tree", options);
}

export function getDocsArticle(
  section: string,
  article: string,
  options: AxiosRequestOptions = {},
): Promise<DocsArticle> {
  return getApi<DocsArticle>(
    `/docs/${encodeURIComponent(section)}/${encodeURIComponent(article)}`,
    options,
  );
}

export function searchDocs(
  query: string,
  options: AxiosRequestOptions = {},
): Promise<DocsSearchResult[]> {
  return getApi<DocsSearchResult[]>("/docs/search", {
    ...options,
    params: { ...options.params, q: query },
  });
}
