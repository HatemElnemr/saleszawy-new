'use client'

import React, { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LuRocket } from "react-icons/lu";

interface LoginLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export default function LoginLayout({
  children,
  title = "مرحباً بك مجدداً في سيلزواي",
  subtitle = "أدخل بيانات حسابك لإدارة مسارات المبيعات وعملاء الواتساب.",
  
}: LoginLayoutProps) {
  const isRegisterPage = usePathname().endsWith("/register");

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground flex flex-col justify-between relative overflow-hidden">
      {/* Background glow ambient decorations */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[600px] bg-sky pointer-events-none" />
      <div className="absolute -top-40 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-teal/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Header Navigation Minimal */}
      <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between relative z-10">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-brand flex items-center justify-center text-primary-foreground font-black text-lg shadow-glow-primary group-hover:scale-105 transition-transform">
            <LuRocket />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-black text-heading tracking-tight flex items-center gap-1.5">
              سيلزواي
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-primary-soft text-primary border border-primary/20">PRO</span>
            </span>
            <span className="text-[9px] text-muted-foreground font-bold -mt-1 tracking-wider">SALESZAWY SAAS</span>
          </div>
        </Link>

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
      </header>

      {/* Main Content Center Area */}
      {children}

      {/* Footer Minimal */}
      <footer className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-xs text-muted-foreground relative z-10 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>
          جميع الحقوق محفوظة &copy; 2026 سيلزواي (Saleszawy).
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <Link href="/" className="hover:text-heading transition-colors">الرئيسية</Link>
          <Link href="/blog" className="hover:text-heading transition-colors">المدونة</Link>
          <Link href="/docs" className="hover:text-heading transition-colors">التوثيق</Link>
        </div>
      </footer>
    </div>
  );
}