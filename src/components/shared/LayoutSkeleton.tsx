import { cn } from "@/lib/utils";

function SkeletonBar({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse rounded-full bg-muted/80", className)}
      aria-hidden="true"
    />
  );
}

/**
 * Page body skeleton shown during route transitions inside MarketingLayout
 * and as the center region of LayoutSkeleton.
 */
export function PageContentSkeleton() {
  return (
    <main
      role="status"
      aria-busy="true"
      aria-label="جاري تحميل الصفحة..."
      className="mx-auto w-full max-w-7xl px-4 pt-28 pb-20 sm:px-6 lg:px-8"
    >
      {/* Hero section skeleton */}
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <SkeletonBar className="h-7 w-40 border border-border/60" />
        <SkeletonBar className="mt-6 h-11 w-full max-w-2xl rounded-2xl" />
        <SkeletonBar className="mt-3 h-11 w-4/5 max-w-xl rounded-2xl" />
        <SkeletonBar className="mt-5 h-5 w-full max-w-lg" />
        <SkeletonBar className="mt-2 h-5 w-2/3 max-w-md" />
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <SkeletonBar className="h-12 w-40 rounded-full" />
          <SkeletonBar className="h-12 w-36 rounded-full bg-muted/50" />
        </div>
      </div>

      {/* Content cards grid skeleton */}
      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="rounded-3xl border border-border/70 bg-card/60 p-6 shadow-card"
          >
            <SkeletonBar className="size-11 rounded-2xl" />
            <SkeletonBar className="mt-5 h-6 w-2/3 rounded-xl" />
            <SkeletonBar className="mt-3 h-4 w-full" />
            <SkeletonBar className="mt-2 h-4 w-5/6" />
            <SkeletonBar className="mt-2 h-4 w-1/2" />
          </div>
        ))}
      </div>
    </main>
  );
}

/**
 * Full-page layout skeleton (navbar + page content + footer) displayed while
 * the root Suspense boundary or backend layout data is loading.
 */
export function LayoutSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="جاري تحميل التخطيط..."
      className="flex min-h-screen flex-col justify-between bg-background text-foreground"
    >
      {/* Navbar skeleton */}
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 rounded-full border border-border/50 bg-background/80 px-3 py-2.5 backdrop-blur-md sm:px-5">
          <div className="flex items-center gap-2.5">
            <SkeletonBar className="size-9 rounded-xl" />
            <div className="space-y-1.5">
              <SkeletonBar className="h-4 w-24" />
              <SkeletonBar className="h-2.5 w-16" />
            </div>
          </div>

          <div className="hidden items-center gap-2 xl:flex">
            {[0, 1, 2, 3, 4].map((index) => (
              <SkeletonBar key={index} className="h-8 w-20 rounded-full" />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <SkeletonBar className="hidden h-9 w-24 rounded-full sm:block" />
            <SkeletonBar className="h-9 w-28 rounded-full" />
          </div>
        </div>
      </header>

      <PageContentSkeleton />

      {/* Footer skeleton */}
      <footer className="border-t border-border/80 bg-card/65 px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="space-y-3 md:col-span-2 lg:col-span-1">
            <SkeletonBar className="h-8 w-32 rounded-xl" />
            <SkeletonBar className="h-4 w-full" />
            <SkeletonBar className="h-4 w-4/5" />
            <SkeletonBar className="mt-2 h-7 w-36 rounded-full" />
          </div>

          {[0, 1, 2].map((col) => (
            <div key={col} className="space-y-3">
              <SkeletonBar className="h-5 w-24 rounded-lg" />
              <div className="space-y-2.5 pt-1">
                <SkeletonBar className="h-4 w-28" />
                <SkeletonBar className="h-4 w-32" />
                <SkeletonBar className="h-4 w-24" />
              </div>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
