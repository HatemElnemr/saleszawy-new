"use server";

import { cookies } from "next/headers";

import {
  changePasswordRequest,
  extractAuthErrors,
  extractAuthMessage,
  extractAuthToken,
  extractAuthUser,
  forgotPasswordRequest,
  getAuthProfile,
  isAuthSuccess,
  loginRequest,
  logoutRequest,
  refreshRequest,
  registerRequest,
  resetPasswordRequest,
} from "@/lib/api";
import { ApiClientError } from "@/lib/api/axios.client";
import {
  AUTH_DEVICE_NAME,
  AUTH_TOKEN_COOKIE,
} from "@/types/auth";
import type {
  ChangePasswordState,
  ForgotPasswordState,
  LoginState,
  LogoutState,
  ProfileState,
  RefreshState,
  RegisterState,
  ResetPasswordState,
} from "./types";

const REMEMBER_ME_MAX_AGE = 60 * 60 * 24 * 30;

function readString(formData: FormData, key: string): string | null {
  const value = formData.get(key);
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed || null;
}

function mapFieldErrors(
  errors: Record<string, string[]>
): Record<string, string[]> {
  const mapped: Record<string, string[]> = {};

  for (const [field, messages] of Object.entries(errors)) {
    const formField =
      field === "name"
        ? "username"
        : field === "password_confirmation"
          ? "confirmPassword"
          : field === "current_password"
            ? "currentPassword"
            : field;
    mapped[formField] = messages;
  }

  return mapped;
}

function friendlyApiMessage(error: unknown, fallback: string): string {
  if (!(error instanceof ApiClientError)) {
    return fallback;
  }

  if (error.status === 401 || error.status === 403) {
    return "بيانات الدخول غير صحيحة. يُرجى المحاولة مرة أخرى.";
  }

  if (error.status === 408 || error.status === 503) {
    return "تعذر الاتصال بالخادم. يُرجى المحاولة لاحقاً.";
  }

  if (!error.message || error.message.startsWith("API error")) {
    return fallback;
  }

  return error.message;
}

function apiFailure(
  error: unknown,
  fallback: string
): { message: string; errors?: Record<string, string[]> } {
  if (!(error instanceof ApiClientError)) {
    return { message: fallback };
  }

  const errors = mapFieldErrors(extractAuthErrors(error.details));
  return {
    message: friendlyApiMessage(error, fallback),
    errors: Object.keys(errors).length ? errors : undefined,
  };
}

async function saveAuthToken(token: string, rememberMe: boolean): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(AUTH_TOKEN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    ...(rememberMe ? { maxAge: REMEMBER_ME_MAX_AGE } : {}),
  });
}

async function readAuthToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_TOKEN_COOKIE)?.value;
}

async function clearAuthToken(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_TOKEN_COOKIE);
}

export async function loginAction(
  _prevState: LoginState | undefined,
  formData: FormData
): Promise<LoginState> {
  const email = readString(formData, "email");
  const password = readString(formData, "password");

  if (!email || !password) {
    return {
      success: false,
      message: "يرجى ملء جميع الحقول المطلوبة.",
    };
  }

  try {
    const response = await loginRequest({
      email,
      password,
      device_name: AUTH_DEVICE_NAME,
    });

    if (!isAuthSuccess(response)) {
      const errors = mapFieldErrors(extractAuthErrors(response));

      return {
        success: false,
        message:
          extractAuthMessage(response) ??
          "فشل تسجيل الدخول. تحقق من بياناتك.",
        errors: Object.keys(errors).length ? errors : undefined,
      };
    }

    const token = extractAuthToken(response);
    if (token) {
      await saveAuthToken(token, formData.get("rememberMe") === "true");
    }

    return {
      success: true,
      message:
        extractAuthMessage(response) ??
        "تم تسجيل الدخول بنجاح! جاري التوجيه إلى لوحة التحكم...",
    };
  } catch (error) {
    const failure = apiFailure(
      error,
      "حدث خطأ أثناء محاولة تسجيل الدخول. يُرجى المحاولة مرة أخرى."
    );

    return { success: false, ...failure };
  }
}

export async function registerAction(
  _prevState: RegisterState | undefined,
  formData: FormData
): Promise<RegisterState> {
  const name =
    readString(formData, "name") ?? readString(formData, "username");
  const email = readString(formData, "email");
  const password = readString(formData, "password");
  const confirmation =
    readString(formData, "password_confirmation") ??
    readString(formData, "confirmPassword");

  if (!name || !email || !password || !confirmation) {
    return {
      success: false,
      message: "يرجى ملء جميع الحقول المطلوبة.",
    };
  }

  if (password !== confirmation) {
    return {
      success: false,
      message: "كلمة المرور وتأكيدها غير متطابقين.",
      errors: {
        confirmPassword: ["تأكيد كلمة المرور غير مطابق."],
      },
    };
  }

  try {
    const response = await registerRequest({
      name,
      email,
      password,
      password_confirmation: confirmation,
      device_name: AUTH_DEVICE_NAME,
    });

    if (!isAuthSuccess(response)) {
      const errors = mapFieldErrors(extractAuthErrors(response));

      return {
        success: false,
        message:
          extractAuthMessage(response) ??
          "فشل تسجيل البيانات. يُرجى مراجعة الحقول.",
        errors: Object.keys(errors).length ? errors : undefined,
      };
    }

    const token = extractAuthToken(response);
    if (token) {
      await saveAuthToken(token, false);
    }

    return {
      success: true,
      message:
        extractAuthMessage(response) ??
        "تم إنشاء حسابك بنجاح! جاري تجهيز تجربتك المجانية...",
    };
  } catch (error) {
    const failure = apiFailure(
      error,
      "حدث خطأ أثناء إنشاء الحساب. يُرجى المحاولة لاحقاً."
    );

    return { success: false, ...failure };
  }
}

export async function getCurrentUserAction(): Promise<ProfileState> {
  const token = await readAuthToken();

  if (!token) {
    return {
      success: false,
      message: "لا توجد جلسة نشطة. يُرجى تسجيل الدخول أولاً.",
      user: null,
    };
  }

  try {
    const response = await getAuthProfile({
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!isAuthSuccess(response)) {
      return {
        success: false,
        message:
          extractAuthMessage(response) ??
          "تعذر تحميل بيانات الملف الشخصي.",
        user: null,
        errors: mapFieldErrors(extractAuthErrors(response)),
      };
    }

    const user = extractAuthUser(response);
    if (!user) {
      return {
        success: false,
        message: "لم يتم استلام بيانات الملف الشخصي من الخادم.",
        user: null,
      };
    }

    return {
      success: true,
      user,
      message: extractAuthMessage(response),
    };
  } catch (error) {
    if (
      error instanceof ApiClientError &&
      (error.status === 401 || error.status === 403)
    ) {
      await clearAuthToken();
    }

    const failure = apiFailure(
      error,
      "حدث خطأ أثناء تحميل بيانات الملف الشخصي."
    );

    return { success: false, user: null, ...failure };
  }
}

export async function logoutAction(): Promise<LogoutState> {
  const token = await readAuthToken();

  try {
    const response = await logoutRequest(
      token ? { headers: { Authorization: `Bearer ${token}` } } : {}
    );

    await clearAuthToken();

    return {
      success: true,
      message: extractAuthMessage(response) ?? "تم تسجيل الخروج بنجاح.",
    };
  } catch {
    await clearAuthToken();

    return {
      success: true,
      message: "تم تسجيل الخروج محلياً. يُرجى المحاولة مرة أخرى لاحقاً.",
    };
  }
}

export async function refreshSessionAction(): Promise<RefreshState> {
  const token = await readAuthToken();

  if (!token) {
    return {
      success: false,
      message: "لا توجد جلسة نشطة لتحديثها.",
    };
  }

  try {
    const response = await refreshRequest({
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!isAuthSuccess(response)) {
      return {
        success: false,
        message:
          extractAuthMessage(response) ?? "تعذر تحديث الجلسة. سجّل الدخول مجدداً.",
      };
    }

    const nextToken = extractAuthToken(response);
    if (!nextToken) {
      await clearAuthToken();

      return {
        success: false,
        message: "لم يتم استلام رمز الجلسة المُحدّث من الخادم.",
      };
    }

    await saveAuthToken(nextToken, false);

    return {
      success: true,
      message: extractAuthMessage(response) ?? "تم تحديث الجلسة بنجاح.",
    };
  } catch (error) {
    if (
      error instanceof ApiClientError &&
      (error.status === 401 || error.status === 403)
    ) {
      await clearAuthToken();
    }

    const failure = apiFailure(error, "تعذر تحديث الجلسة. حاول مرة أخرى.");
    return { success: false, ...failure };
  }
}

export async function forgotPasswordAction(
  _prevState: ForgotPasswordState | undefined,
  formData: FormData
): Promise<ForgotPasswordState> {
  const email = readString(formData, "email");

  if (!email) {
    return {
      success: false,
      message: "يرجى إدخال البريد الإلكتروني المسجل.",
      errors: { email: ["يرجى إدخال البريد الإلكتروني المسجل."] },
    };
  }

  try {
    const response = await forgotPasswordRequest({
      email,
      device_name: AUTH_DEVICE_NAME,
    });

    if (!isAuthSuccess(response)) {
      return {
        success: false,
        message:
          extractAuthMessage(response) ?? "تعذر إرسال رمز التحقق. حاول مرة أخرى.",
        errors: mapFieldErrors(extractAuthErrors(response)),
      };
    }

    return {
      success: true,
      message:
        extractAuthMessage(response) ??
        "تم إرسال رمز التحقق إلى بريدك الإلكتروني.",
    };
  } catch (error) {
    const failure = apiFailure(
      error,
      "تعذر إرسال رمز التحقق. يُرجى المحاولة لاحقاً."
    );

    return { success: false, ...failure };
  }
}

export async function resetPasswordAction(
  _prevState: ResetPasswordState | undefined,
  formData: FormData
): Promise<ResetPasswordState> {
  const token = readString(formData, "token");
  const email = readString(formData, "email");
  const password = readString(formData, "password");
  const confirmation = readString(formData, "password_confirmation");

  if (!token || !email || !password || !confirmation) {
    return {
      success: false,
      message: "يرجى ملء جميع الحقول المطلوبة.",
    };
  }

  if (password !== confirmation) {
    return {
      success: false,
      message: "كلمة المرور وتأكيدها غير متطابقين.",
      errors: {
        confirmPassword: ["تأكيد كلمة المرور غير مطابق."],
      },
    };
  }

  try {
    const response = await resetPasswordRequest({
      token,
      email,
      password,
      password_confirmation: confirmation,
      device_name: AUTH_DEVICE_NAME,
    });

    if (!isAuthSuccess(response)) {
      return {
        success: false,
        message:
          extractAuthMessage(response) ?? "تعذر إعادة تعيين كلمة المرور.",
        errors: mapFieldErrors(extractAuthErrors(response)),
      };
    }

    return {
      success: true,
      message:
        extractAuthMessage(response) ??
        "تم تحديث كلمة المرور بنجاح. يمكنك تسجيل الدخول الآن.",
    };
  } catch (error) {
    const failure = apiFailure(
      error,
      "تعذر إعادة تعيين كلمة المرور. يُرجى المحاولة لاحقاً."
    );

    return { success: false, ...failure };
  }
}

export async function changePasswordAction(
  _prevState: ChangePasswordState | undefined,
  formData: FormData
): Promise<ChangePasswordState> {
  const currentPassword = readString(formData, "current_password");
  const password = readString(formData, "password");
  const confirmation = readString(formData, "password_confirmation");

  if (!currentPassword || !password || !confirmation) {
    return {
      success: false,
      message: "يرجى ملء جميع حقول كلمة المرور.",
    };
  }

  const token = await readAuthToken();
  if (!token) {
    return {
      success: false,
      message: "لا توجد جلسة نشطة. يُرجى تسجيل الدخول أولاً.",
    };
  }

  try {
    const response = await changePasswordRequest(
      {
        current_password: currentPassword,
        password,
        password_confirmation: confirmation,
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    if (!isAuthSuccess(response)) {
      return {
        success: false,
        message: extractAuthMessage(response) ?? "تعذر تغيير كلمة المرور.",
        errors: mapFieldErrors(extractAuthErrors(response)),
      };
    }

    return {
      success: true,
      message: extractAuthMessage(response) ?? "تم تغيير كلمة المرور بنجاح.",
    };
  } catch (error) {
    const failure = apiFailure(
      error,
      "تعذر تغيير كلمة المرور. يُرجى المحاولة لاحقاً."
    );

    return { success: false, ...failure };
  }
}
