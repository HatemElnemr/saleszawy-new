import type { Metadata } from "next";
import { Suspense } from "react";
import { FeatureDetail } from "@/features/features/components/FeatureDetail.client";

export const metadata: Metadata = {
  title: "تفاصيل الميزة | Saleszawy",
  description: "اكتشف تفاصيل مميزات منصة Saleszawy وأدواتها لمساعدة فريقك على النمو.",
};

export default function FeatureDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto min-h-[70vh] max-w-5xl px-4 py-24 sm:px-6">
          <div className="h-10 w-2/3 animate-pulse rounded-xl bg-muted" />
          <div className="mt-6 h-28 animate-pulse rounded-2xl bg-muted/70" />
        </main>
      }
    >
      {params.then(({ slug }) => (
        <FeatureDetail slug={slug} />
      ))}
    </Suspense>
  );
}
