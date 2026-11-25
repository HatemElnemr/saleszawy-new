import axios, { AxiosError, type AxiosInstance } from "axios";
import type {
  ApiErrorShape,
  AxiosRequestOptions,
  QueryParamValue,
} from "@/types/api";

const DEFAULT_BASE_URL = "https://api.saleszawy.com/api/v1";

export class ApiClientError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly details?: unknown;

  constructor({ status, message, code, details }: ApiErrorShape) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

function resolveBaseUrl(): string {
  const configured =
    typeof window === "undefined"
      ? process.env.INTERNAL_API_URL ||
        process.env.NEXT_PUBLIC_API_URL ||
        DEFAULT_BASE_URL
      : process.env.NEXT_PUBLIC_API_URL || DEFAULT_BASE_URL;
  return configured.replace(/\/+$/, "");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function unwrapData<T>(payload: unknown): T {
  if (isRecord(payload) && "data" in payload && payload.data !== undefined) {
    return payload.data as T;
  }

  return payload as T;
}

function serializeParams(params?: Record<string, QueryParamValue>): string {
  if (!params) {
    return "";
  }

  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      searchParams.append(key, String(value));
    }
  }

  return searchParams.toString();
}

function normalizeError(error: unknown): ApiClientError {
  if (error instanceof ApiClientError) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<Record<string, unknown>>;

    if (axiosError.code === "ERR_CANCELED") {
      return new ApiClientError({
        status: 499,
        code: "REQUEST_CANCELLED",
        message: "Request was cancelled",
      });
    }

    if (axiosError.code === "ECONNABORTED") {
      return new ApiClientError({
        status: 408,
        code: "REQUEST_TIMEOUT",
        message: "Request timed out",
      });
    }

    if (axiosError.response) {
      const responseData = isRecord(axiosError.response.data)
        ? axiosError.response.data
        : null;

      const message =
        responseData && typeof responseData.message === "string"
          ? responseData.message
          : `API error ${axiosError.response.status}: ${
              axiosError.response.statusText || "Request failed"
            }`;

      const code =
        responseData && typeof responseData.code === "string"
          ? responseData.code
          : axiosError.code;

      const details =
        responseData && "errors" in responseData
          ? responseData.errors
          : axiosError.response.data;

      return new ApiClientError({
        status: axiosError.response.status,
        message,
        code,
        details,
      });
    }

    return new ApiClientError({
      status: 503,
      code: axiosError.code ?? "NETWORK_ERROR",
      message: axiosError.message || "Network error while contacting API",
    });
  }

  return new ApiClientError({
    status: 500,
    code: "UNKNOWN_ERROR",
    message: error instanceof Error ? error.message : "Unexpected error",
  });
}

export const axiosInstance: AxiosInstance = axios.create({
  baseURL: resolveBaseUrl(),
  timeout: 10_000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  paramsSerializer: {
    serialize: serializeParams,
  },
});

export async function getApi<T>(
  endpoint: string,
  options: AxiosRequestOptions = {}
): Promise<T> {
  try {
    const response = await axiosInstance.get<unknown>(endpoint, {
      params: options.params,
      signal: options.signal,
      timeout: options.timeoutMs,
      headers: options.headers,
    });

    return unwrapData<T>(response.data);
  } catch (error) {
    throw normalizeError(error);
  }
}

export async function postApi<TResponse, TBody = unknown>(
  endpoint: string,
  body?: TBody,
  options: AxiosRequestOptions = {}
): Promise<TResponse> {
  try {
    const response = await axiosInstance.post<unknown>(endpoint, body, {
      params: options.params,
      signal: options.signal,
      timeout: options.timeoutMs,
      headers: options.headers,
    });

    return unwrapData<TResponse>(response.data);
  } catch (error) {
    throw normalizeError(error);
  }
}