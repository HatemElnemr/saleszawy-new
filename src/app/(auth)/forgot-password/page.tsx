import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/features/auth/components/ForgotPasswordForm.client";

export const metadata: Metadata = {
  title: "استعادة كلمة المرور | منصة سيلزواي",
  description: "استعد الوصول إلى حسابك على سيلزواي عبر رمز تحقق يُرسل إلى بريدك الإلكتروني.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ForgotPasswordPage() {
  return (
    <main className="relative z-10 flex grow items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <ForgotPasswordForm />
      </div>
    </main>
  );
}
