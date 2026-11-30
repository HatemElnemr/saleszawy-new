"use client";

import Link from "next/link";
import { LuArrowLeft, LuKeyRound, LuRefreshCw } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthFormCard } from "./AuthFormCard";

export function VerifyOtpForm() {
  return (
    <AuthFormCard
      eyebrow="تحقق من الهوية"
      title="أدخل رمز التحقق"
      description="أرسلنا رمزاً مكوّناً من 6 أرقام إلى بريدك الإلكتروني. أدخل الرمز أدناه للمتابعة."
      activeStep={2}
      footer={
        <>
          تحتاج إلى مساعدة؟{" "}
          <Link href="/login" className="font-bold text-primary hover:underline">
            العودة إلى تسجيل الدخول
          </Link>
        </>
      }
    >
      {/* UI only — no-op guard until the OTP verification endpoint is available. */}
      <form onSubmit={(event) => event.preventDefault()} className="space-y-6">
        <fieldset>
          <legend className="mb-3 flex items-center gap-1.5 text-xs font-bold text-heading">
            <LuKeyRound className="text-primary" /> رمز التحقق (OTP)
          </legend>
          <div className="flex items-center justify-center gap-2" dir="ltr">
            {Array.from({ length: 6 }).map((_, index) => (
              <Input
                key={index}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                aria-label={`الرقم ${index + 1} من رمز التحقق`}
                autoComplete={index === 0 ? "one-time-code" : "off"}
                placeholder="•"
                className="size-11 rounded-xl border-border bg-background p-0 text-center font-en text-lg font-black text-heading focus:border-primary sm:size-12"
              />
            ))}
          </div>
        </fieldset>

        <div className="text-center text-xs text-muted-foreground">
          لم يصلك الرمز؟{" "}
          <button
            type="button"
            className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
          >
            <LuRefreshCw /> إعادة الإرسال
          </button>
        </div>

        <Button
          type="submit"
          variant="brand"
          size="lg"
          className="h-12 w-full text-sm font-black shadow-glow-primary"
        >
          <span>تحقق من الرمز</span>
          <LuArrowLeft className="rtl:rotate-180" />
        </Button>

        <div className="text-center">
          <Link
            href="/reset-password"
            className="text-[11px] font-bold text-muted-foreground transition-colors hover:text-primary hover:underline"
          >
            المتابعة إلى إعادة تعيين كلمة المرور
          </Link>
        </div>
      </form>
    </AuthFormCard>
  );
}
