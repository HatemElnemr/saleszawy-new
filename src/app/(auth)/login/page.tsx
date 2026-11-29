import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/components/LoginForm.client";

export const metadata: Metadata = {
  title: "تسجيل الدخول إلى حسابك | منصة سيلزواي",
  description: "أدخل بيانات حسابك لإدارة مسارات المبيعات وعملاء الواتساب وأتمتة الصفقات.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function LoginPage() {
  return (
    <main className="grow flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 relative z-10">
      <div className="max-w-md w-full">
        <LoginForm />
      </div>
    </main>
  );
}
