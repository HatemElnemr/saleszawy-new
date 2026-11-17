"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LuMail,
  LuLock,
  LuArrowLeft,
  LuSparkles,
  LuCircleCheck,
} from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert("تم تسجيل الدخول بنجاح!");
    }, 1500);
  };

  return (
    <main className="flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 relative z-10">
      <div className="max-w-md w-full">
        {/* Card Container */}
        <div className="bg-card rounded-3xl p-8 sm:p-10 border border-primary/30 shadow-xl relative overflow-hidden backdrop-blur-xl">
          <div className="absolute -top-24 -right-24 w-60 h-60 bg-primary-soft rounded-full blur-3xl pointer-events-none"></div>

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
              <label className="text-xs font-bold text-heading block">
                البريد الإلكتروني للشركة أو المستخدم
              </label>
              <div className="relative">
                <Input
                  type="email"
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
                <label className="font-bold text-heading">كلمة المرور</label>
                <Link
                  href="/forgot-password"
                  className="text-primary hover:underline text-[11px]"
                >
                  هل نسيت كلمة المرور؟
                </Link>
              </div>
              <div className="relative">
                <Input
                  type="password"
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
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked === true)}
                />
                <span>تذكرني على هذا الجهاز</span>
              </label>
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
                  <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></span>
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

          {/* Security Notice Footer */}
          <div className="mt-8 pt-6 border-t border-border text-center space-y-3">
            <div className="flex items-center justify-center gap-2 text-[11px] text-muted-foreground">
              <LuCircleCheck className="text-teal text-xs" />
              <span>اتصال مشفر وآمن بالكامل عبر بروتوكول SSL</span>
            </div>
            <div className="text-[11px] text-muted-foreground">
              تحتاج إلى مساعدة أو واجهت مشكلة في الدخول؟{" "}
              <a
                href="https://wa.me/201212020075"
                target="_blank"
                rel="noreferrer"
                className="text-primary font-bold hover:underline"
              >
                تواصل معنا عبر واتساب
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
