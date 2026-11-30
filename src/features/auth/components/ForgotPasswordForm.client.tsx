"use client";

import { useState } from "react";
import Link from "next/link";
import { LuArrowLeft, LuMail } from "react-icons/lu";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthFormCard } from "./AuthFormCard";
import { FieldError } from "./FieldError";
import { forgotPasswordAction } from "../actions";
import {
  forgotPasswordSchema,
  getAuthFieldErrors,
  getFirstAuthError,
  normalizeAuthErrors,
  type AuthFieldErrors,
} from "../validation";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<AuthFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = forgotPasswordSchema.safeParse({ email });

    if (!parsed.success) {
      setErrors(getAuthFieldErrors(parsed.error));
      toast.error(getFirstAuthError(parsed.error));
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.set("email", parsed.data.email);

      const res = await forgotPasswordAction(undefined, formData);
      if (res.success) {
        toast.success(
          res.message ?? "تم إرسال رمز التحقق إلى بريدك الإلكتروني.",
        );
        return;
      }

      if (res.errors) {
        setErrors(normalizeAuthErrors(res.errors));
      }
      toast.error(res.message ?? "تعذر إرسال رمز التحقق. حاول مرة أخرى.");
    } catch {
      toast.error("تعذر إرسال رمز التحقق. يُرجى المحاولة لاحقاً.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthFormCard
      eyebrow="استعادة الحساب"
      title="هل نسيت كلمة المرور؟"
      description="أدخل بريدك الإلكتروني المسجل، وسنرسل لك رمز تحقق مكوّن من 6 أرقام لإعادة تعيين كلمة المرور."
      activeStep={1}
      footer={
        <>
          تذكرت كلمة المرور؟{" "}
          <Link href="/login" className="font-bold text-primary hover:underline">
            العودة إلى تسجيل الدخول
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="space-y-1.5">
          <label
            htmlFor="forgot-email"
            className="block text-xs font-bold text-heading"
          >
            البريد الإلكتروني المسجل
          </label>
          <div className="relative">
            <Input
              id="forgot-email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setErrors((current) =>
                  current.email ? { ...current, email: undefined } : current,
                );
              }}
              dir="ltr"
              placeholder="name@company.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "forgot-email-error" : undefined}
              className="h-12 rounded-xl border-border bg-background pr-10 text-sm font-en text-heading focus:border-primary"
            />
            <LuMail className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          </div>
          <FieldError id="forgot-email-error" message={errors.email} />
        </div>

        <Button
          type="submit"
          variant="brand"
          size="lg"
          disabled={isSubmitting}
          className="h-12 w-full text-sm font-black shadow-glow-primary"
        >
          <span>{isSubmitting ? "جاري الإرسال..." : "إرسال رمز التحقق"}</span>
          <LuArrowLeft className="rtl:rotate-180" />
        </Button>

        <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
          سيتم إرسال الرمز إلى بريدك الإلكتروني خلال دقائق.
        </p>
      </form>
    </AuthFormCard>
  );
}
