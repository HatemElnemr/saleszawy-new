"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LuMail,
  LuLock,
  LuArrowLeft,
  LuSparkles,
  LuCircleCheck,
} from "react-icons/lu";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { loginAction } from "../actions";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.set("email", email);
      formData.set("password", password);
      formData.set("device_name", "web");
      formData.set("rememberMe", String(rememberMe));

      const res = await loginAction(undefined, formData);
      if (res.success) {
        toast.success(res.message || "تم تسجيل الدخول بنجاح!");
        router.replace("/");
        return;
      }

      toast.error(res.message || "فشل تسجيل الدخول. تحقق من بياناتك.");
    } catch {
      toast.error(
        "حدث خطأ أثناء محاولة تسجيل الدخول. يُرجى المحاولة مرة أخرى.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-card rounded-3xl p-8 sm:p-10 border border-primary/30 shadow-xl relative overflow-hidden backdrop-blur-xl">
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-primary-soft rounded-full blur-3xl pointer-events-none" />

      {/* Header Text */}
      <div className="text-center mb-8 space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary-soft text-primary border border-primary/20 mb-2">
          <LuSparkles className="text-teal text-xs" />
          تسجيل دخول المشتركين
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-heading tracking-tight">
          مرحباً بك مجدداً في{" "}
          <span className="text-gradient-brand">سيلزواي</span>
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          أدخل بيانات حسابك لإدارة مسارات المبيعات وعملاء الواتساب.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="login-email"
            className="text-xs font-bold text-heading block"
          >
            البريد الإلكتروني للشركة أو المستخدم
          </label>
          <div className="relative">
            <Input
              id="login-email"
              type="email"
              name="email"
              dir="ltr"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full bg-background border-border rounded-xl px-4 py-3 text-xs text-heading placeholder-muted-foreground pr-10 h-11 focus:border-primary"
            />
            <LuMail className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground text-sm pointer-events-none" />
          </div>
        </div>

        {/* Password Field */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="login-password" className="font-bold text-heading">
              كلمة المرور
            </label>
          </div>
          <div className="relative">
            <Input
              id="login-password"
              type="password"
              name="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-background border-border rounded-xl px-4 py-3 text-xs text-heading placeholder-muted-foreground pr-10 h-11 focus:border-primary"
            />
            <LuLock className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground text-sm pointer-events-none" />
          </div>
        </div>

        {/* Remember Me Checkbox */}
        <div className="flex items-center justify-between py-1">
          <label className="flex items-center gap-2 cursor-pointer text-xs text-muted-foreground hover:text-heading transition-colors">
            <Checkbox
              id="remember-me"
              checked={rememberMe}
              onCheckedChange={(checked) => setRememberMe(checked === true)}
            />
            <span>تذكرني على هذا الجهاز</span>
          </label>
          <Link
            href="/forgot-password"
            className="text-primary hover:underline text-[11px]"
          >
            هل نسيت كلمة المرور؟
          </Link>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="brand"
          size="lg"
          className="w-full h-12 text-sm font-black shadow-glow-primary"
          disabled={isLoading}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
              جاري التحقق وتسجيل الدخول...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <span>تسجيل الدخول للنظام</span>
              <LuArrowLeft className="rtl:rotate-180 text-xs" />
            </span>
          )}
        </Button>
      </form>

      {/* Footer: account prompt + security notice */}
      <div className="mt-8 pt-6 border-t border-border text-center space-y-3">
        <div className="flex items-center justify-center gap-2 text-[11px] text-muted-foreground">
          <LuCircleCheck className="text-teal text-xs" />
          <span>اتصال مشفر وآمن بالكامل عبر بروتوكول SSL</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-muted-foreground">
          ليس لديك حساب شركة؟{" "}
          <Link
            href="/register"
            className="font-black text-primary hover:underline"
          >
            إنشاء حساب جديد
          </Link>
        </div>
      </div>
    </div>
  );
}
