import type { Metadata } from "next";
import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm.client";

export const metadata: Metadata = {
  title: "إعادة تعيين كلمة المرور | منصة سيلزواي",
  description: "أنشئ كلمة مرور جديدة لحسابك على منصة سيلزواي.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ResetPasswordPage() {
  return (
    <main className="relative z-10 flex grow items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <ResetPasswordForm />
      </div>
    </main>
  );
}
