import Link from "next/link";
import { FiArrowRight, FiHome, FiLayers, FiTag } from "react-icons/fi";

export default function NotFound() {
  return (
    <main
      id="main-content"
      dir="rtl"
      className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-background px-4 py-16 text-foreground sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-2xl rounded-2xl border border-border bg-card/60 p-8 text-center shadow-sm backdrop-blur-sm sm:p-12">
        <p className="text-sm font-semibold tracking-wide text-primary">
          خطأ 404 • الصفحة غير موجودة
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          عذرًا، لم نتمكن من العثور على هذه الصفحة
        </h1>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
          قد يكون الرابط الذي فتحته غير صحيح أو تم نقل الصفحة أو حذفها. يمكنك
          العودة إلى الصفحة الرئيسية أو استكشاف مميزات وباقات نظام{" "}
          <span className="font-semibold text-foreground">Saleszawy</span>.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-95 sm:w-auto"
          >
            <FiHome className="h-4 w-4" aria-hidden="true" />
            <span>العودة إلى الرئيسية</span>
            <FiArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" />
          </Link>

          <Link
            href="/features"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition hover:bg-accent sm:w-auto"
          >
            <FiLayers className="h-4 w-4" aria-hidden="true" />
            <span>استعراض المميزات</span>
          </Link>

          <Link
            href="/pricing"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition hover:bg-accent sm:w-auto"
          >
            <FiTag className="h-4 w-4" aria-hidden="true" />
            <span>الباقات والأسعار</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
