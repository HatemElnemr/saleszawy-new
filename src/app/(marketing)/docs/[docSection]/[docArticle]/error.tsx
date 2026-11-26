"use client";

export default function DocsArticleError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      role="alert"
      className="mx-auto my-16 max-w-2xl rounded-3xl border border-destructive/20 bg-card p-8 text-center"
    >
      <h1 className="text-xl font-black text-heading">
        تعذر تحميل صفحة التوثيق
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        تحقق من اتصالك وحاول تحميل الصفحة مرة أخرى.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground"
      >
        إعادة المحاولة
      </button>
    </div>
  );
}
