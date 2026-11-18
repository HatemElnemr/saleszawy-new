"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function AuthHeaderNav() {
  const pathname = usePathname();
  const isRegisterPage = pathname.endsWith("/register");

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-muted-foreground hidden sm:inline">
        {isRegisterPage ? "لديك حساب بالفعل؟" : "ليس لديك حساب شركة؟"}
      </span>
      <Link
        href={isRegisterPage ? "/login" : "/register"}
        className="px-4 py-2 text-xs font-bold text-primary bg-primary-soft hover:bg-primary/20 rounded-xl border border-primary/30 transition-all shadow-sm"
      >
        {isRegisterPage ? "تسجيل الدخول" : "إنشاء حساب جديد"}
      </Link>
    </div>
  );
}
