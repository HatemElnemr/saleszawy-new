"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LuArrowLeft,
  LuCircleCheck,
  LuEye,
  LuEyeOff,
  LuLock,
  LuMail,
  LuUser,
} from "react-icons/lu";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { registerAction } from "../actions";

export function RegisterForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.set("username", username);
      formData.set("email", email);
      formData.set("password", password);
      formData.set("confirmPassword", confirmPassword);

      const res = await registerAction(undefined, formData);
      if (res.success) {
        toast.success(res.message || "تم إنشاء حسابك بنجاح!");
      } else {
        toast.error(res.message || "فشل تسجيل البيانات. يُرجى مراجعة الحقول.");
      }
    } catch {
      toast.error("حدث خطأ أثناء إنشاء الحساب. يُرجى المحاولة لاحقاً.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-card p-7 shadow-xl backdrop-blur-xl sm:p-9">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-brand" />
      <div className="pointer-events-none absolute -top-24 -right-24 size-52 rounded-full bg-primary-soft blur-3xl" />

      <div className="relative mb-7 text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-[11px] font-black text-primary">
          <LuCircleCheck className="text-teal" /> تجربة مجانية 3 أيام
        </span>
        <h1 className="text-2xl font-black tracking-tight text-heading sm:text-3xl">
          أنشئ حسابك في{" "}
          <span className="text-gradient-brand">سيلزواي</span>
        </h1>
        <p className="mx-auto max-w-sm text-xs leading-relaxed text-muted-foreground sm:text-sm">
          أربع بيانات فقط للبدء. أدخل اسم المستخدم وبريدك الإلكتروني وكلمة المرور.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative space-y-5">
        {/* Username */}
        <div className="space-y-1.5">
          <label
            htmlFor="register-username"
            className="block text-xs font-bold text-heading"
          >
            اسم المستخدم
          </label>
          <div className="relative">
            <Input
              id="register-username"
              type="text"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="مثال: ahmed_mahmoud"
              required
              className="h-12 rounded-xl border-border bg-background pr-10 text-sm text-heading focus:border-primary"
            />
            <LuUser className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label
            htmlFor="register-email"
            className="block text-xs font-bold text-heading"
          >
            البريد الإلكتروني
          </label>
          <div className="relative">
            <Input
              id="register-email"
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              dir="ltr"
              placeholder="name@company.com"
              required
              className="h-12 rounded-xl border-border bg-background pr-10 text-sm font-en text-heading focus:border-primary"
            />
            <LuMail className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label
            htmlFor="register-password"
            className="block text-xs font-bold text-heading"
          >
            كلمة المرور
          </label>
          <div className="relative">
            <Input
              id="register-password"
              type={showPassword ? "text" : "password"}
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="8 أحرف أو أرقام على الأقل"
              minLength={8}
              required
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

        {/* Confirm password */}
        <div className="space-y-1.5">
          <label
            htmlFor="register-confirm-password"
            className="block text-xs font-bold text-heading"
          >
            تأكيد كلمة المرور
          </label>
          <div className="relative">
            <Input
              id="register-confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="أعد كتابة كلمة المرور"
              minLength={8}
              required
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

        <div className="pt-1">
          <Button
            type="submit"
            variant="brand"
            size="lg"
            disabled={isSubmitting}
            className="h-12 w-full text-sm font-black shadow-glow-primary"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                جاري إنشاء الحساب...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                إنشاء الحساب
                <LuArrowLeft className="rtl:rotate-180" />
              </span>
            )}
          </Button>
          <p className="mt-2.5 text-center text-[11px] leading-relaxed text-muted-foreground">
            بالضغط على إنشاء الحساب، فإنك توافق على{" "}
            <Link href="/terms" className="font-bold text-primary hover:underline">
              شروط الاستخدام
            </Link>{" "}
            و
            <Link href="/privacy" className="font-bold text-primary hover:underline">
              سياسة الخصوصية
            </Link>
            .
          </p>
        </div>
      </form>

      <div className="relative mt-7 flex items-center justify-center gap-2 border-t border-border pt-5 text-[11px] text-muted-foreground">
        <LuLock className="text-teal" />
        بياناتك محفوظة بتشفير كامل ولا تتم مشاركتها مع أي طرف ثالث.
      </div>

      <div className="relative mt-4 text-center text-xs text-muted-foreground">
        لديك حساب بالفعل؟{" "}
        <Link href="/login" className="font-black text-primary hover:underline">
          تسجيل الدخول
        </Link>
      </div>
    </div>
  );
}
