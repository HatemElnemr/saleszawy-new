import "server-only";
import type { FetchOptions } from "@/types/api";

const API_BASE_URL = 
  process.env.INTERNAL_API_URL || 
  process.env.NEXT_PUBLIC_API_URL || 
  "https://api.saleszawy.com/api/v1";

export async function fetchApi<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const { params, ...init } = options;

  let url = `${API_BASE_URL}${endpoint}`;
  if (params) {
    const searchParams = new URLSearchParams(params);
    url += `?${searchParams.toString()}`;
  }

  const response = await fetch(url, {
    ...init,
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json",
      ...init.headers,
    },
  });

  const json: unknown = await response.json();

  if (!response.ok) {
    const message =
      isRecord(json) && typeof json.message === "string"
        ? json.message
        : `API error: ${response.statusText}`;
    throw new Error(message);
  }

  return (isRecord(json) && "data" in json ? json.data : json) as T;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
