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
  const tenant = formData.get("tenant");
  const adminName = formData.get("adminName");
  const phone = formData.get("phone");
  const email = formData.get("email");
  const password = formData.get("password");

  if (!tenant || !adminName || !phone || !email || !password) {
    return {
      success: false,
      message: "يرجى استكمال جميع بيانات مساحة العمل الإلزامية.",
    };
  }

  // Simulated registration delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    success: true,
    message: "تم إنشاء وتجهيز مساحة العمل بنجاح! جاري إعداد الرابط المخصص...",
  };
}
