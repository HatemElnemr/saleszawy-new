"use client";

import Image from "next/image";
import { useState } from "react";
import {
  LuEye,
  LuEyeOff,
  LuKeyRound,
  LuLock,
  LuMail,
  LuUserRound,
} from "react-icons/lu";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { AuthUser } from "@/types/auth";
import { changePasswordAction } from "../actions";
import { FieldError } from "./FieldError";
import {
  changePasswordSchema,
  getAuthFieldErrors,
  getFirstAuthError,
  normalizeAuthErrors,
  type AuthFieldErrors,
} from "../validation";
import {
  getAvatarInitial,
  getAvatarUrl,
  getDisplayName,
} from "../utils/avatar";

export interface ProfileFormProps {
  user: AuthUser;
}

export function ProfileForm({ user }: ProfileFormProps) {
  const avatarUrl = getAvatarUrl(user);
  const displayName = getDisplayName(user);
  const email = typeof user.email === "string" ? user.email : "—";

  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<AuthFieldErrors>({});
  const [showCurrent, setShowCurrent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function clearError(field: string) {
    setErrors((current) =>
      current[field] ? { ...current, [field]: undefined } : current,
    );
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsed = changePasswordSchema.safeParse({
      currentPassword,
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
      formData.set("current_password", parsed.data.currentPassword);
      formData.set("password", parsed.data.password);
      formData.set("password_confirmation", parsed.data.confirmPassword);

      const res = await changePasswordAction(undefined, formData);
      if (res.success) {
        toast.success(res.message ?? "تم تغيير كلمة المرور بنجاح.");
        setCurrentPassword("");
        setPassword("");
        setConfirmPassword("");
        return;
      }

      if (res.errors) {
        setErrors(normalizeAuthErrors(res.errors));
      }
      toast.error(res.message ?? "تعذر تغيير كلمة المرور.");
    } catch {
      toast.error("تعذر تغيير كلمة المرور. يُرجى المحاولة لاحقاً.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-6 rounded-3xl border border-primary/30 bg-card p-7 shadow-xl backdrop-blur-xl sm:p-9">
      <div className="flex items-center gap-4 border-b border-border pb-6">
        <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-primary/30 bg-primary-soft text-xl font-black text-primary shadow-glow-primary">
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={displayName}
              width={64}
              height={64}
              unoptimized
              className="size-full object-cover"
            />
          ) : (
            getAvatarInitial(user)
          )}
        </div>
        <div>
          <h1 className="text-xl font-black text-heading">بيانات الحساب</h1>
          <p className="mt-1 text-xs text-muted-foreground">
            بياناتك للعرض فقط. يمكنك تغيير كلمة المرور من الأسفل.
          </p>
        </div>
      </div>

      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-background/60 p-4">
          <dt className="flex items-center gap-1.5 text-[11px] font-bold text-muted-foreground">
            <LuUserRound className="text-primary" />
            الاسم / اسم المستخدم
          </dt>
          <dd className="mt-1.5 text-sm font-black text-heading">
            {displayName}
          </dd>
        </div>
        <div className="rounded-2xl border border-border bg-background/60 p-4">
          <dt className="flex items-center gap-1.5 text-[11px] font-bold text-muted-foreground">
            <LuMail className="text-primary" />
            البريد الإلكتروني
          </dt>
          <dd className="mt-1.5 font-en text-sm font-black text-heading" dir="ltr">
            {email}
          </dd>
        </div>
      </dl>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="flex items-center gap-2 border-t border-border pt-6">
          <span className="flex size-8 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <LuKeyRound />
          </span>
          <h2 className="text-base font-black text-heading">تغيير كلمة المرور</h2>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="current-password"
            className="block text-xs font-bold text-heading"
          >
            كلمة المرور الحالية
          </label>
          <div className="relative">
            <Input
              id="current-password"
              name="current_password"
              type={showCurrent ? "text" : "password"}
              value={currentPassword}
              onChange={(event) => {
                setCurrentPassword(event.target.value);
                clearError("currentPassword");
              }}
              placeholder="••••••••"
              aria-invalid={Boolean(errors.currentPassword)}
              aria-describedby={
                errors.currentPassword ? "current-password-error" : undefined
              }
              className="h-12 rounded-xl border-border bg-background pr-10 text-sm text-heading focus:border-primary"
            />
            <button
              type="button"
              onClick={() => setShowCurrent((value) => !value)}
              aria-label={showCurrent ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-heading"
            >
              {showCurrent ? <LuEyeOff size={16} /> : <LuEye size={16} />}
            </button>
          </div>
          <FieldError
            id="current-password-error"
            message={errors.currentPassword}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="profile-new-password"
            className="block text-xs font-bold text-heading"
          >
            كلمة المرور الجديدة
          </label>
          <div className="relative">
            <Input
              id="profile-new-password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                clearError("password");
                clearError("confirmPassword");
              }}
              placeholder="8 أحرف أو أرقام على الأقل"
              minLength={8}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "profile-new-password-error" : undefined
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
          <FieldError
            id="profile-new-password-error"
            message={errors.password}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="profile-confirm-password"
            className="block text-xs font-bold text-heading"
          >
            تأكيد كلمة المرور الجديدة
          </label>
          <div className="relative">
            <Input
              id="profile-confirm-password"
              name="password_confirmation"
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value);
                clearError("confirmPassword");
              }}
              placeholder="أعد كتابة كلمة المرور الجديدة"
              minLength={8}
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={
                errors.confirmPassword ? "profile-confirm-error" : undefined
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
              {showConfirmPassword ? (
                <LuEyeOff size={16} />
              ) : (
                <LuEye size={16} />
              )}
            </button>
          </div>
          <FieldError
            id="profile-confirm-error"
            message={errors.confirmPassword}
          />
        </div>

        <div className="flex items-start gap-2 rounded-xl border border-border bg-muted/50 p-3 text-[11px] leading-relaxed text-muted-foreground">
          <LuLock className="mt-0.5 shrink-0 text-teal" />
          <span>
            سيتم تحديث كلمة المرور لحسابك مباشرة بعد التحقق من بياناتك الحالية.
          </span>
        </div>

        <Button
          type="submit"
          variant="brand"
          size="lg"
          disabled={isSubmitting}
          className="h-12 w-full text-sm font-black"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
              جاري التحديث...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              تغيير كلمة المرور
              <LuKeyRound />
            </span>
          )}
        </Button>
      </form>
    </div>
  );
}
