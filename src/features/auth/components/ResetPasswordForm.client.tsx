"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LuArrowLeft,
  LuEye,
  LuEyeOff,
  LuKeyRound,
  LuLock,
  LuMail,
} from "react-icons/lu";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthFormCard } from "./AuthFormCard";
import { FieldError } from "./FieldError";
import { resetPasswordAction } from "../actions";
import {
  getAuthFieldErrors,
  getFirstAuthError,
  normalizeAuthErrors,
  resetPasswordSchema,
  type AuthFieldErrors,
} from "../validation";

export interface ResetPasswordFormProps {
  token?: string;
  email?: string;
}

export function ResetPasswordForm({
  token: initialToken = "",
  email: initialEmail = "",
}: ResetPasswordFormProps) {
  const [token, setToken] = useState(initialToken);
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<AuthFieldErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function clearError(field: string) {
    setErrors((current) =>
      current[field] ? { ...current, [field]: undefined } : current,
    );
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = resetPasswordSchema.safeParse({
      token,
      email,
      password,
      confirmPassword,
    });

    if (!parsed.success) {
      setErrors(getAuthFieldErrors(parsed.error));
      toast.error(getFirstAuthError(parsed.error));
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.set("token", parsed.data.token);
      formData.set("email", parsed.data.email);
      formData.set("password", parsed.data.password);
      formData.set("password_confirmation", parsed.data.confirmPassword);

      const res = await resetPasswordAction(undefined, formData);
      if (res.success) {
        toast.success(
          res.message ?? "تم تحديث كلمة المرور بنجاح. يمكنك تسجيل الدخول الآن.",
        );
        return;
      }

      if (res.errors) {
        setErrors(normalizeAuthErrors(res.errors));
      }
      toast.error(res.message ?? "تعذر إعادة تعيين كلمة المرور.");
    } catch {
      toast.error("تعذر إعادة تعيين كلمة المرور. يُرجى المحاولة لاحقاً.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthFormCard
      eyebrow="كلمة مرور جديدة"
      title="إعادة تعيين كلمة المرور"
      description="أدخل رمز التحقق وبريدك الإلكتروني المسجل، ثم اختر كلمة مرور قوية لحسابك."
      activeStep={3}
      footer={
        <>
          هل تحتاج إلى حساب جديد؟{" "}
          <Link href="/register" className="font-bold text-primary hover:underline">
            إنشاء حساب
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="reset-email"
              className="block text-xs font-bold text-heading"
            >
              البريد الإلكتروني المسجل
            </label>
            <div className="relative">
              <Input
                id="reset-email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearError("email");
                }}
                dir="ltr"
                placeholder="name@company.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "reset-email-error" : undefined}
                className="h-12 rounded-xl border-border bg-background pr-10 text-sm font-en text-heading focus:border-primary"
              />
              <LuMail className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            </div>
            <FieldError id="reset-email-error" message={errors.email} />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reset-token"
              className="block text-xs font-bold text-heading"
            >
              رمز التحقق
            </label>
            <div className="relative">
              <Input
                id="reset-token"
                name="token"
                type="text"
                value={token}
                onChange={(event) => {
                  setToken(event.target.value);
                  clearError("token");
                }}
                dir="ltr"
                placeholder="رمز التحقق المرسل لبريدك"
                aria-invalid={Boolean(errors.token)}
                aria-describedby={errors.token ? "reset-token-error" : undefined}
                className="h-12 rounded-xl border-border bg-background pr-10 text-sm font-en text-heading focus:border-primary"
              />
              <LuKeyRound className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            </div>
            <FieldError id="reset-token-error" message={errors.token} />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="new-password"
            className="block text-xs font-bold text-heading"
          >
            كلمة المرور الجديدة
          </label>
          <div className="relative">
            <Input
              id="new-password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                clearError("password");
                clearError("confirmPassword");
              }}
              required
              minLength={8}
              placeholder="••••••••"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "new-password-error" : undefined
              }
              className="h-12 rounded-xl border-border bg-background pr-10 text-sm text-heading focus:border-primary"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-heading"
            >
              {showPassword ? <LuEyeOff size={16} /> : <LuEye size={16} />}
            </button>
          </div>
          <FieldError id="new-password-error" message={errors.password} />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="confirm-password"
            className="block text-xs font-bold text-heading"
          >
            تأكيد كلمة المرور الجديدة
          </label>
          <div className="relative">
            <Input
              id="confirm-password"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value);
                clearError("confirmPassword");
              }}
              required
              minLength={8}
              placeholder="••••••••"
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={
                errors.confirmPassword ? "confirm-password-error" : undefined
              }
              className="h-12 rounded-xl border-border bg-background pr-10 text-sm text-heading focus:border-primary"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((value) => !value)}
              aria-label={
                showConfirmPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-heading"
            >
              {showConfirmPassword ? <LuEyeOff size={16} /> : <LuEye size={16} />}
            </button>
          </div>
          <FieldError
            id="confirm-password-error"
            message={errors.confirmPassword}
          />
        </div>

        <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-muted-foreground">
          <LuLock className="mt-0.5 shrink-0 text-teal" />
          استخدم كلمة مرور مختلفة عن كلمات المرور التي استخدمتها من قبل.
        </p>

        <Button
          type="submit"
          variant="brand"
          size="lg"
          disabled={isSubmitting}
          className="h-12 w-full text-sm font-black shadow-glow-primary"
        >
          <span>{isSubmitting ? "جاري التحديث..." : "تحديث كلمة المرور"}</span>
          <LuArrowLeft className="rtl:rotate-180" />
        </Button>
      </form>
    </AuthFormCard>
  );
}
