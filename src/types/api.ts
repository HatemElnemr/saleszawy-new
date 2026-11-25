export type QueryParamValue = string | number | boolean | undefined;

export interface AxiosRequestOptions {
  params?: Record<string, QueryParamValue>;
  timeoutMs?: number;
  signal?: AbortSignal;
  headers?: Record<string, string>;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success?: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    currentPage: number;
    lastPage: number;
    perPage: number;
    total: number;
  };
}

export interface ApiErrorShape {
  status: number;
  message: string;
  code?: string;
  details?: unknown;
}