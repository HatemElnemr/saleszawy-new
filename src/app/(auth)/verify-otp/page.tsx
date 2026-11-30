import type { Metadata } from "next";
import { VerifyOtpForm } from "@/features/auth/components/VerifyOtpForm.client";

export const metadata: Metadata = {
  title: "تحقق من رمز استعادة كلمة المرور | منصة سيلزواي",
  description: "أدخل رمز التحقق المرسل إلى بريدك الإلكتروني لإكمال استعادة كلمة المرور.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function VerifyOtpPage() {
  return (
    <main className="relative z-10 flex grow items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <VerifyOtpForm />
      </div>
    </main>
  );
}
