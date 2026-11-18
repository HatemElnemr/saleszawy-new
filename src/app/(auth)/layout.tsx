import type { ReactNode } from "react";
import Link from "next/link";
import { LuRocket } from "react-icons/lu";
import { AuthHeaderNav } from "@/features/auth/components/AuthHeaderNav.client";
import { AuthFooter } from "@/features/auth/components/AuthFooter";

export interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground flex flex-col justify-between relative overflow-hidden">
      {/* Background glow ambient decorations */}
      <div className="absolute inset-x-0 top-0 -z-10 h-150 bg-sky pointer-events-none" />
      <div className="absolute -top-40 right-1/4 w-125 h-125 bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-100 h-100 bg-teal/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Header Navigation Minimal */}
      <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between relative z-10">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-brand flex items-center justify-center text-primary-foreground font-black text-lg shadow-glow-primary group-hover:scale-105 transition-transform">
            <LuRocket />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-black text-heading tracking-tight flex items-center gap-1.5">
              سيلزواي
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-primary-soft text-primary border border-primary/20">
                PRO
              </span>
            </span>
            <span className="text-[9px] text-muted-foreground font-bold -mt-1 tracking-wider">
              SALESZAWY SAAS
            </span>
          </div>
        </Link>

        {/* Client navigation island for active route status */}
        <AuthHeaderNav />
      </header>

      {/* Main Content Center Area */}
      {children}

      {/* Clean shared minimal footer */}
      <AuthFooter />
    </div>
  );
}
