"use server";

import { cookies } from "next/headers";

import {
  createPostComment,
  extractAuthErrors,
  extractAuthToken,
  isAuthSuccess,
  refreshRequest,
} from "@/lib/api";
import { ApiClientError } from "@/lib/api/axios.client";
import { AUTH_TOKEN_COOKIE } from "@/types/auth";
import type { CommentState } from "./types";

function bearerHeaders(token: string) {
  return { headers: { Authorization: `Bearer ${token}` } };
}

async function tryRefreshAuthToken(token: string): Promise<string | undefined> {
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

function extractCommentErrorMessage(error: unknown): string {
  if (error instanceof ApiClientError) {
    const fieldErrors = extractAuthErrors(error.details);
    const bodyError = fieldErrors.body?.[0];
    if (bodyError) {
      return bodyError;
    }

    if (error.message && !error.message.startsWith("API error")) {
      return error.message;
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "تعذر نشر التعليق. يُرجى المحاولة لاحقاً.";
}

export async function createCommentAction(
  post: string | number,
  formData: FormData
): Promise<CommentState> {
  const bodyValue = formData.get("body");
  const body = typeof bodyValue === "string" ? bodyValue.trim() : "";

  if (!body) {
    return {
      success: false,
      message: "يرجى كتابة التعليق قبل الإرسال.",
    };
  }

  const cookieStore = await cookies();
  let token = cookieStore.get(AUTH_TOKEN_COOKIE)?.value;

  if (!token) {
    return {
      success: false,
      message: "يجب تسجيل الدخول أولاً لإضافة تعليق.",
    };
  }

  try {
    const comment = await createPostComment(post, { body }, bearerHeaders(token));

    return {
      success: true,
      message: "تم نشر تعليقك بنجاح.",
      comment,
    };
  } catch (error) {
    if (error instanceof ApiClientError && error.status === 401) {
      const refreshedToken = await tryRefreshAuthToken(token);
      if (refreshedToken) {
        token = refreshedToken;
        cookieStore.set(AUTH_TOKEN_COOKIE, refreshedToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
        });

        try {
          const comment = await createPostComment(
            post,
            { body },
            bearerHeaders(refreshedToken)
          );
          return {
            success: true,
            message: "تم نشر تعليقك بنجاح.",
            comment,
          };
        } catch (retryError) {
          return {
            success: false,
            message: extractCommentErrorMessage(retryError),
          };
        }
      }

      cookieStore.delete(AUTH_TOKEN_COOKIE);
      return {
        success: false,
        message: "انتهت جلستك. يُرجى تسجيل الدخول مجدداً.",
      };
    }

    return {
      success: false,
      message: extractCommentErrorMessage(error),
    };
  }
}
