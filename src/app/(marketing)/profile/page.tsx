import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LuSparkles } from "react-icons/lu";
import { getCurrentUser } from "@/features/auth/session";
import { ProfileForm } from "@/features/auth/components/ProfileForm.client";

export const metadata: Metadata = {
  title: "الملف الشخصي | سيلزواي",
  description: "عرض بيانات حسابك وتغيير كلمة المرور من مكان واحد.",
  robots: {
    index: false,
    follow: true,
  },
};

export default async function ProfilePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="relative z-10 min-h-screen px-4 pt-28 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-[11px] font-black text-primary">
            <LuSparkles className="text-teal" /> حساب سيلزواي
          </span>
        </div>
        <ProfileForm user={user} />
      </div>
    </main>
  );
}
