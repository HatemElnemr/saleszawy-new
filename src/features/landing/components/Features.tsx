import { Suspense } from "react";
import { cn } from "@/lib/utils";
import { getPageBlock } from "@/lib/api";
import { FeaturesContent } from "@/features/landing/components/FeaturesContent";
import type { ShowcaseBlockData } from "@/types/page-block";

async function FeaturesData() {
  const showcaseBlock = await getPageBlock<ShowcaseBlockData>(
    "home",
    "showcase",
  );

  return <FeaturesContent showcaseBlock={showcaseBlock} />;
}

function FeaturesLoading() {
  return (
    <section id="features" className="relative px-4 py-16 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-150 bg-sky" />
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
        <div className="h-7 w-40 animate-pulse rounded-full bg-card" />
        <div className="h-12 w-80 animate-pulse rounded-2xl bg-card" />
        <div className="h-8 w-full max-w-xl animate-pulse rounded-xl bg-card/70" />
      </div>
      <div className="mx-auto mt-8 grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <div
            key={index}
            className={cn(
              "h-96 animate-pulse rounded-3xl border bg-card/70",
              index === 0 && "md:col-span-2",
            )}
          />
        ))}
      </div>
    </section>
  );
}

export function Features() {
  return (
    <Suspense fallback={<FeaturesLoading />}>
      <FeaturesData />
    </Suspense>
  );
}
