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

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({} as Record<string, unknown>));
    const message = typeof errorBody.message === "string" 
      ? errorBody.message 
      : `API error: ${response.statusText}`;
    throw new Error(message);
  }

  const json = await response.json();
  return json.data !== undefined ? (json.data as T) : (json as T);
}
