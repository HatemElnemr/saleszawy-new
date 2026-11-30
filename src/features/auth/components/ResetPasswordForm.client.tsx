"use client";

import { useState } from "react";
import Link from "next/link";
import { LuArrowLeft, LuEye, LuEyeOff, LuLock } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthFormCard } from "./AuthFormCard";

export function ResetPasswordForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <AuthFormCard
      eyebrow="كلمة مرور جديدة"
      title="إعادة تعيين كلمة المرور"
      description="اختر كلمة مرور قوية لحسابك. يجب ألا تقل عن 8 أحرف أو أرقام."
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
      {/* UI only — no-op guard until the password-reset endpoint is available. */}
      <form onSubmit={(event) => event.preventDefault()} className="space-y-5">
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
              required
              minLength={8}
              placeholder="••••••••"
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
              required
              minLength={8}
              placeholder="••••••••"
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
        </div>

        <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-muted-foreground">
          <LuLock className="mt-0.5 shrink-0 text-teal" />
          استخدم كلمة مرور مختلفة عن كلمات المرور التي استخدمتها من قبل.
        </p>

        <Button
          type="submit"
          variant="brand"
          size="lg"
          className="h-12 w-full text-sm font-black shadow-glow-primary"
        >
          <span>تحديث كلمة المرور</span>
          <LuArrowLeft className="rtl:rotate-180" />
        </Button>
      </form>
    </AuthFormCard>
  );
}
