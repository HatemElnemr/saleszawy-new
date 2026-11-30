import axios, { AxiosError, type AxiosInstance } from "axios";
import type {
  ApiErrorShape,
  AxiosRequestOptions,
  QueryParamValue,
} from "@/types/api";

const DEFAULT_BASE_URL = "https://saleszawy-production.up.railway.app/api/v1";
// Home preloads several independent page blocks at once. Keep enough slots
// warm so lazy sections don't queue behind a small global limit.
const MAX_CONCURRENT_GETS = 12;

let activeGetRequests = 0;
const pendingGetRequests: Array<() => void> = [];

function drainPendingGetRequests(): void {
  while (activeGetRequests < MAX_CONCURRENT_GETS && pendingGetRequests.length) {
    pendingGetRequests.shift()?.();
  }
}

function runLimitedGet<T>(
  request: () => Promise<T>,
  signal?: AbortSignal
): Promise<T> {
  if (typeof window === "undefined") {
    return request();
  }

  if (signal?.aborted) {
    return Promise.reject(new axios.CanceledError("Request canceled"));
  }

  return new Promise<T>((resolve, reject) => {
    let started = false;

    const start = () => {
      if (signal?.aborted) {
        signal.removeEventListener("abort", cancelQueuedRequest);
        reject(new axios.CanceledError("Request canceled"));
        return;
      }

      started = true;
      signal?.removeEventListener("abort", cancelQueuedRequest);
      activeGetRequests += 1;

      const releaseSlot = () => {
        activeGetRequests -= 1;
        drainPendingGetRequests();
      };

      void Promise.resolve()
        .then(request)
        .then(
          (response) => {
            resolve(response);
            releaseSlot();
          },
          (error: unknown) => {
            reject(error);
            releaseSlot();
          }
        );
    };

    const cancelQueuedRequest = () => {
      if (started) {
        return;
      }

      const queuedIndex = pendingGetRequests.indexOf(start);
      if (queuedIndex !== -1) {
        pendingGetRequests.splice(queuedIndex, 1);
      }
      reject(new axios.CanceledError("Request canceled"));
    };

    signal?.addEventListener("abort", cancelQueuedRequest, { once: true });

    if (activeGetRequests < MAX_CONCURRENT_GETS) {
      start();
    } else {
      pendingGetRequests.push(start);
    }
  });
}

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
        process.env.API_URL ||
        DEFAULT_BASE_URL
      : process.env.API_URL || DEFAULT_BASE_URL;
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
    const response = await runLimitedGet(
      () =>
        axiosInstance.get<unknown>(endpoint, {
          params: options.params,
          signal: options.signal,
          timeout: options.timeoutMs,
          headers: options.headers,
        }),
      options.signal
    );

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

export async function getApiRaw<TResponse>(
  endpoint: string,
  options: AxiosRequestOptions = {}
): Promise<TResponse> {
  try {
    const response = await runLimitedGet(
      () =>
        axiosInstance.get<unknown>(endpoint, {
          params: options.params,
          signal: options.signal,
          timeout: options.timeoutMs,
          headers: options.headers,
        }),
      options.signal
    );

    return response.data as TResponse;
  } catch (error) {
    throw normalizeError(error);
  }
}

export async function postApiRaw<TResponse, TBody = unknown>(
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

    return response.data as TResponse;
  } catch (error) {
    throw normalizeError(error);
  }
}