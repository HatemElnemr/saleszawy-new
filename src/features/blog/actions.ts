"use server";

import { cookies } from "next/headers";

import { createPostComment } from "@/lib/api";
import { ApiClientError } from "@/lib/api/axios.client";
import { AUTH_TOKEN_COOKIE } from "@/types/auth";
import type { CommentState } from "./types";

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
  const token = cookieStore.get(AUTH_TOKEN_COOKIE)?.value;

  if (!token) {
    return {
      success: false,
      message: "يجب تسجيل الدخول أولاً لإضافة تعليق.",
    };
  }

  try {
    const comment = await createPostComment(
      post,
      { body },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    return {
      success: true,
      message: "تم نشر تعليقك بنجاح.",
      comment,
    };
  } catch (error) {
    if (error instanceof ApiClientError && error.status === 401) {
      return {
        success: false,
        message: "انتهت جلستك. يُرجى تسجيل الدخول مجدداً.",
      };
    }

    return {
      success: false,
      message:
        error instanceof Error && error.message
          ? error.message
          : "تعذر نشر التعليق. يُرجى المحاولة لاحقاً.",
    };
  }
}
