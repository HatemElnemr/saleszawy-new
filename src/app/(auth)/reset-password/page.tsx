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

export interface ResetPasswordPageProps {
  searchParams: Promise<{ token?: string | string[]; email?: string | string[] }>;
}

function firstValue(value?: string | string[]): string | undefined {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const params = await searchParams;

  return (
    <main className="relative z-10 flex grow items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <ResetPasswordForm
          token={firstValue(params.token)}
          email={firstValue(params.email)}
        />
      </div>
    </main>
  );
}
