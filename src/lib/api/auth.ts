import { getApiRaw, postApiRaw } from "./axios.client";
import type { AxiosRequestOptions } from "@/types/api";
import type {
  AuthEnvelope,
  AuthUser,
  ChangePasswordPayload,
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
} from "@/types/auth";

const TOKEN_KEYS = [
  "token",
  "access_token",
  "accessToken",
  "plain_text_token",
  "plainTextToken",
  "api_token",
  "bearer_token",
] as const;

const NESTED_KEYS = [
  "data",
  "user",
  "attributes",
  "result",
  "meta",
  "details",
] as const;

const TOKEN_PATTERN =
  /^(?:\d+\|[A-Za-z0-9._~+/=-]+|[A-Za-z0-9._~+/=-]{16,})$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTokenLike(value: unknown): value is string {
  return typeof value === "string" && TOKEN_PATTERN.test(value);
}

function isAuthUser(value: Record<string, unknown>): value is AuthUser {
  return (
    "id" in value || "name" in value || "email" in value || "username" in value
  );
}

function visitNested(
  payload: unknown,
  seen: Set<unknown>,
  visitor: (record: Record<string, unknown>) => void
): void {
  if (!isRecord(payload) || seen.has(payload)) {
    return;
  }

  seen.add(payload);
  visitor(payload);

  for (const key of NESTED_KEYS) {
    const nested = payload[key];
    if (isRecord(nested) || typeof nested === "string") {
      visitNested(nested, seen, visitor);
    }
  }
}

export function extractAuthToken(payload: unknown): string | undefined {
  let token: string | undefined;

  visitNested(payload, new Set(), (record) => {
    if (token) {
      return;
    }

    for (const key of TOKEN_KEYS) {
      if (isTokenLike(record[key])) {
        token = record[key];
        return;
      }
    }

    if (isTokenLike(record.data)) {
      token = record.data;
    }
  });

  return token;
}

export function extractAuthUser(payload: unknown): AuthUser | undefined {
  let user: AuthUser | undefined;

  visitNested(payload, new Set(), (record) => {
    if (!user && isAuthUser(record)) {
      user = record as AuthUser;
    }
  });

  return user;
}

export function extractAuthMessage(payload: unknown): string | undefined {
  let message: string | undefined;

  visitNested(payload, new Set(), (record) => {
    if (!message && typeof record.message === "string" && record.message.trim()) {
      message = record.message;
    }
  });

  return message;
}

function normalizeErrorValues(value: unknown): string[] {
  if (typeof value === "string") {
    return value.trim() ? [value] : [];
  }

  if (Array.isArray(value)) {
    return value.flatMap((item) => normalizeErrorValues(item));
  }

  if (isRecord(value) && typeof value.message === "string") {
    return normalizeErrorValues(value.message);
  }

  return [];
}

function collectAuthErrors(
  payload: unknown,
  output: Record<string, string[]>,
  depth = 0
): void {
  if (depth > 5 || !isRecord(payload)) {
    return;
  }

  const errors = payload.errors;
  if (errors !== undefined) {
    if (isRecord(errors)) {
      for (const [field, value] of Object.entries(errors)) {
        const messages = normalizeErrorValues(value);
        if (messages.length) {
          output[field] = messages;
        }
      }
    } else {
      const messages = normalizeErrorValues(errors);
      if (messages.length) {
        output.form = messages;
      }
    }
  }

  for (const key of NESTED_KEYS) {
    const nested = payload[key];
    if (isRecord(nested)) {
      collectAuthErrors(nested, output, depth + 1);
    }
  }
}

export function extractAuthErrors(
  payload: unknown
): Record<string, string[]> {
  const errors: Record<string, string[]> = {};
  collectAuthErrors(payload, errors);
  return errors;
}

export function isAuthSuccess(payload: unknown): boolean {
  if (!isRecord(payload)) {
    return false;
  }

  if (payload.success === false || Object.keys(extractAuthErrors(payload)).length) {
    return false;
  }

  return (
    payload.success === true ||
    Boolean(extractAuthToken(payload)) ||
    Boolean(extractAuthUser(payload)) ||
    Boolean(extractAuthMessage(payload))
  );
}

export async function loginRequest(
  payload: LoginPayload,
  options: AxiosRequestOptions = {}
): Promise<AuthEnvelope> {
  return postApiRaw<AuthEnvelope, LoginPayload>(
    "/auth/login",
    payload,
    options
  );
}

export async function registerRequest(
  payload: RegisterPayload,
  options: AxiosRequestOptions = {}
): Promise<AuthEnvelope> {
  return postApiRaw<AuthEnvelope, RegisterPayload>(
    "/auth/register",
    payload,
    options
  );
}

export async function getAuthProfile(
  options: AxiosRequestOptions = {}
): Promise<AuthEnvelope> {
  return getApiRaw<AuthEnvelope>("/auth/me", options);
}

export async function logoutRequest(
  options: AxiosRequestOptions = {}
): Promise<AuthEnvelope> {
  return postApiRaw<AuthEnvelope, Record<string, never>>(
    "/auth/logout",
    {},
    options
  );
}

export async function refreshRequest(
  options: AxiosRequestOptions = {}
): Promise<AuthEnvelope> {
  return postApiRaw<AuthEnvelope, Record<string, never>>(
    "/auth/refresh",
    {},
    options
  );
}

export async function forgotPasswordRequest(
  payload: ForgotPasswordPayload,
  options: AxiosRequestOptions = {}
): Promise<AuthEnvelope> {
  return postApiRaw<AuthEnvelope, ForgotPasswordPayload>(
    "/auth/forgot-password",
    payload,
    options
  );
}

export async function resetPasswordRequest(
  payload: ResetPasswordPayload,
  options: AxiosRequestOptions = {}
): Promise<AuthEnvelope> {
  return postApiRaw<AuthEnvelope, ResetPasswordPayload>(
    "/auth/reset-password",
    payload,
    options
  );
}

export async function changePasswordRequest(
  payload: ChangePasswordPayload,
  options: AxiosRequestOptions = {}
): Promise<AuthEnvelope> {
  return postApiRaw<AuthEnvelope, ChangePasswordPayload>(
    "/auth/change-password",
    payload,
    options
  );
}
