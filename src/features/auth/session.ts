import { cache } from "react";
import { cookies } from "next/headers";

import {
  extractAuthToken,
  extractAuthUser,
  getAuthProfile,
  isAuthSuccess,
  refreshRequest,
} from "@/lib/api";
import { ApiClientError } from "@/lib/api/axios.client";
import { AUTH_TOKEN_COOKIE } from "@/types/auth";
import type { AuthUser } from "@/types/auth";

function bearerHeaders(token: string) {
  return { headers: { Authorization: `Bearer ${token}` } };
}

async function readAuthToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_TOKEN_COOKIE)?.value;
}

async function saveAuthToken(token: string): Promise<void> {
  try {
    const cookieStore = await cookies();

    cookieStore.set(AUTH_TOKEN_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });
  } catch {
    // Cookie writes are ignored when invoked from a Server Component render.
  }
}

async function clearAuthToken(): Promise<void> {
  try {
    const cookieStore = await cookies();
    cookieStore.delete(AUTH_TOKEN_COOKIE);
  } catch {
    // Cookie deletes are ignored when invoked from a Server Component render.
  }
}

async function tryRefreshToken(token: string): Promise<string | undefined> {
  try {
    const response = await refreshRequest(bearerHeaders(token));
    if (!isAuthSuccess(response)) {
      return undefined;
    }

    return extractAuthToken(response);
  } catch {
    return undefined;
  }
}

/**
 * Shared server-side profile lookup used by the header and profile page.
 * A single expired token is refreshed transparently before the session is
 * discarded, so users are not logged out on every expired access token.
 */
export const getCurrentUser = cache(async (): Promise<AuthUser | null> => {
  const token = await readAuthToken();
  if (!token) {
    return null;
  }

  try {
    const response = await getAuthProfile(bearerHeaders(token));
    if (isAuthSuccess(response)) {
      return extractAuthUser(response) ?? null;
    }

    return null;
  } catch (error) {
    const unauthorized =
      error instanceof ApiClientError &&
      (error.status === 401 || error.status === 403);

    if (!unauthorized) {
      return null;
    }

    const refreshedToken = await tryRefreshToken(token);
    if (!refreshedToken) {
      await clearAuthToken();
      return null;
    }

    await saveAuthToken(refreshedToken);

    try {
      const retry = await getAuthProfile(bearerHeaders(refreshedToken));
      if (isAuthSuccess(retry)) {
        return extractAuthUser(retry) ?? null;
      }
    } catch {
      // Fall through to the logged-out state below.
    }

    await clearAuthToken();
    return null;
  }
});
