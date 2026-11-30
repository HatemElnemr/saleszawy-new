"use client";

import Link from "next/link";
import { LuArrowLeft, LuMail } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthFormCard } from "./AuthFormCard";

export function ForgotPasswordForm() {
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
      {/* UI only — no-op guard until the password-reset endpoint is available. */}
      <form onSubmit={(event) => event.preventDefault()} className="space-y-5">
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
              required
              dir="ltr"
              placeholder="name@company.com"
              className="h-12 rounded-xl border-border bg-background pr-10 text-sm font-en text-heading focus:border-primary"
            />
            <LuMail className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        <Button
          type="submit"
          variant="brand"
          size="lg"
          className="h-12 w-full text-sm font-black shadow-glow-primary"
        >
          <span>إرسال رمز التحقق</span>
          <LuArrowLeft className="rtl:rotate-180" />
        </Button>

        <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
          سيتم إرسال الرمز إلى بريدك الإلكتروني خلال دقائق.
        </p>
      </form>
    </AuthFormCard>
  );
}
