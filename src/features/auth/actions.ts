"use server";

import type { LoginState, RegisterState } from "./types";

export async function loginAction(
  _prevState: LoginState | undefined,
  formData: FormData,
): Promise<LoginState> {
  const email = formData.get("email");
  const password = formData.get("password");

  if (!email || !password) {
    return {
      success: false,
      message: "يرجى ملء جميع الحقول المطلوبة.",
    };
  }

  // Simulated authentication delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  return {
    success: true,
    message: "تم تسجيل الدخول بنجاح! جاري التوجيه إلى لوحة التحكم...",
  };
}

export async function registerAction(
  _prevState: RegisterState | undefined,
  formData: FormData,
): Promise<RegisterState> {
  const username = formData.get("username");
  const email = formData.get("email");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  if (!username || !email || !password || !confirmPassword) {
    return {
      success: false,
      message: "يرجى ملء جميع الحقول المطلوبة.",
    };
  }

  if (password !== confirmPassword) {
    return {
      success: false,
      message: "كلمة المرور وتأكيدها غير متطابقين.",
      errors: {
        confirmPassword: ["تأكيد كلمة المرور غير مطابق."],
      },
    };
  }

  // Simulated registration delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    success: true,
    message: "تم إنشاء حسابك بنجاح! جاري تجهيز تجربتك المجانية...",
  };
}
