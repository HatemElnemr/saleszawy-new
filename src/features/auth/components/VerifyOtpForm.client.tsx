"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LuArrowLeft, LuRefreshCw } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { AuthFormCard } from "./AuthFormCard";

const OTP_LENGTH = 6;
const EMPTY_CODE = Array.from({ length: OTP_LENGTH }, () => "");

export function VerifyOtpForm() {
  const router = useRouter();
  const [code, setCode] = useState(EMPTY_CODE);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const updateDigit = (index: number, value: string) => {
    const digits = value.replace(/\D/g, "");
    const nextCode = [...code];

    if (digits.length > 1) {
      digits
        .slice(0, OTP_LENGTH - index)
        .split("")
        .forEach((digit, offset) => {
          nextCode[index + offset] = digit;
        });
      setCode(nextCode);
      inputRefs.current[Math.min(index + digits.length, OTP_LENGTH - 1)]?.focus();
      return;
    }

    nextCode[index] = digits;
    setCode(nextCode);
    if (digits && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  return (
    <AuthFormCard
      eyebrow="استعادة الحساب"
      title="أدخل رمز التحقق"
      description="أدخل الرمز المكوّن من 6 أرقام الذي أرسلناه إلى بريدك الإلكتروني."
      activeStep={2}
      footer={
        <>
          هل تذكرت كلمة المرور؟{" "}
          <Link href="/login" className="font-bold text-primary hover:underline">
            العودة إلى تسجيل الدخول
          </Link>
        </>
      }
    >
      <div className="space-y-5">
        <fieldset dir="ltr" className="space-y-2">
          <legend className="mb-3 w-full text-center text-xs font-bold text-heading">
            رمز التحقق
          </legend>
          <div className="flex justify-center gap-2 sm:gap-3">
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(element) => {
                  inputRefs.current[index] = element;
                }}
                aria-label={`الرقم ${index + 1} من رمز التحقق`}
                autoComplete={index === 0 ? "one-time-code" : "off"}
                inputMode="numeric"
                maxLength={1}
                pattern="[0-9]*"
                type="text"
                value={digit}
                onChange={(event) => updateDigit(index, event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Backspace" && !digit && index > 0) {
                    inputRefs.current[index - 1]?.focus();
                  }
                  if (event.key === "ArrowLeft" && index > 0) {
                    inputRefs.current[index - 1]?.focus();
                  }
                  if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
                    inputRefs.current[index + 1]?.focus();
                  }
                }}
                className="size-11 rounded-xl border border-input bg-background text-center text-lg font-extrabold text-heading shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 sm:size-12"
              />
            ))}
          </div>
        </fieldset>

        <Button
          type="button"
          variant="soft"
          className="h-11 w-full"
          onClick={() => router.replace("/forgot-password")}
        >
          <LuRefreshCw aria-hidden="true" />
          إعادة الإرسال
        </Button>

        <Link
          href="/reset-password"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-brand px-5 text-sm font-extrabold text-primary-foreground shadow-glow-primary transition hover:-translate-y-0.5 hover:brightness-105"
        >
          المتابعة إلى إعادة تعيين كلمة المرور
          <LuArrowLeft aria-hidden="true" />
        </Link>
      </div>
    </AuthFormCard>
  );
}
