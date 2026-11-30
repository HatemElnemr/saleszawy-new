import { z, type ZodError } from "zod";

const emailMessage = "يرجى إدخال بريد إلكتروني صالح.";
const passwordMessage =
  "يجب أن تتكون كلمة المرور من 8 أحرف أو أرقام على الأقل.";

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "يرجى إدخال البريد الإلكتروني المسجل.")
    .email(emailMessage),
});

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "يجب أن يتكون اسم المستخدم من 3 أحرف على الأقل."),
    email: z
      .string()
      .trim()
      .min(1, "يرجى إدخال البريد الإلكتروني.")
      .email(emailMessage),
    password: z
      .string()
      .min(8, passwordMessage)
      .regex(/[A-Z]/, "يجب أن تتضمن كلمة المرور حرفاً كبيراً واحداً على الأقل")
      .regex(/[a-z]/, "يجب أن تتضمن كلمة المرور حرفاً صغيراً واحداً على الأقل")
      .regex(/[0-9]/, "يجب أن تتضمن كلمة المرور رقماً واحداً على الأقل")
      .regex(
        /[^A-Za-z0-9]/,
        "يجب أن تتضمن كلمة المرور رمزاً خاصاً واحداً على الأقل",
      ),
    confirmPassword: z.string().min(1, "يرجى تأكيد كلمة المرور."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "كلمة المرور وتأكيدها غير متطابقين.",
  });

export const resetPasswordSchema = z
  .object({
    token: z.string().trim().min(1, "رمز إعادة التعيين مفقود."),
    email: z
      .string()
      .trim()
      .min(1, "يرجى إدخال البريد الإلكتروني المسجل.")
      .email(emailMessage),
    password: z
      .string()
      .min(8, passwordMessage)
      .regex(/[A-Z]/, "يجب أن تتضمن كلمة المرور حرفاً كبيراً واحداً على الأقل")
      .regex(/[a-z]/, "يجب أن تتضمن كلمة المرور حرفاً صغيراً واحداً على الأقل")
      .regex(/[0-9]/, "يجب أن تتضمن كلمة المرور رقماً واحداً على الأقل")
      .regex(
        /[^A-Za-z0-9]/,
        "يجب أن تتضمن كلمة المرور رمزاً خاصاً واحداً على الأقل",
      ),
    confirmPassword: z.string().min(1, "يرجى تأكيد كلمة المرور الجديدة."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "كلمة المرور وتأكيدها غير متطابقين.",
  });

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "يرجى إدخال كلمة المرور الحالية."),
    password: z
      .string()
      .min(8, passwordMessage)
      .regex(/[A-Z]/, "يجب أن تتضمن كلمة المرور حرفاً كبيراً واحداً على الأقل")
      .regex(/[a-z]/, "يجب أن تتضمن كلمة المرور حرفاً صغيراً واحداً على الأقل")
      .regex(/[0-9]/, "يجب أن تتضمن كلمة المرور رقماً واحداً على الأقل")
      .regex(
        /[^A-Za-z0-9]/,
        "يجب أن تتضمن كلمة المرور رمزاً خاصاً واحداً على الأقل",
      ),
    confirmPassword: z.string().min(1, "يرجى تأكيد كلمة المرور الجديدة."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "كلمة المرور وتأكيدها غير متطابقين.",
  });

export type AuthFieldErrors = Record<string, string | undefined>;

export function getAuthFieldErrors(error: ZodError): AuthFieldErrors {
  const errors: AuthFieldErrors = {};

  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? "form");
    if (!errors[field]) {
      errors[field] = issue.message;
    }
  }

  return errors;
}

export function getFirstAuthError(error: ZodError): string {
  return error.issues[0]?.message ?? "يرجى مراجعة الحقول المدخلة.";
}

export function normalizeAuthErrors(
  errors?: Record<string, string[]>,
): AuthFieldErrors {
  const fieldAliases: Record<string, string> = {
    username: "name",
    password_confirmation: "confirmPassword",
    current_password: "currentPassword",
  };

  const normalized: AuthFieldErrors = {};
  for (const [field, messages] of Object.entries(errors ?? {})) {
    normalized[fieldAliases[field] ?? field] = messages[0];
  }

  return normalized;
}
