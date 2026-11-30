import type { Metadata } from "next";
import { LuSparkles, LuZap } from "react-icons/lu";
import { RegisterForm } from "@/features/auth/components/RegisterForm.client";

export const metadata: Metadata = {
  title: "إنشاء حساب جديد | تجربة مجانية 3 أيام - سيلزواي",
  description:
    "أنشئ حسابك في سيلزواي بالاسم والإيميل وكلمة المرور فقط، وابدأ تجربتك المجانية لإدارة مبيعاتك.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function RegisterPage() {
  return (
    <main className="relative z-10 flex grow items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <RegisterForm />

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card/70 p-3 shadow-card">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
              <LuZap />
            </span>
            <span className="text-[11px] font-bold leading-relaxed text-muted-foreground">
              تجربة كاملة بالميزات لمدة 3 أيام
            </span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card/70 p-3 shadow-card">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-teal-soft text-teal">
              <LuSparkles />
            </span>
            <span className="text-[11px] font-bold leading-relaxed text-muted-foreground">
              بدون بطاقة ائتمان أو التزامات
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
