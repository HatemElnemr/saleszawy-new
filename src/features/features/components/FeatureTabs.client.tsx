"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";
import {
  FEATURE_ICONS,
  FEATURE_ICON_FALLBACK,
} from "@/features/features/data/feature-icons";
import { useFeatures } from "@/features/features/hooks/useFeatures";

export function FeatureTabs() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { data, isLoading, isError, refetch } = useFeatures("features");
  const categories = data?.categories ?? [];
  const features = data?.features ?? [];
  const selectedCategory = categories.some(
    (category) => category.slug === activeCategory,
  )
    ? activeCategory
    : "all";
  const filteredFeatures =
    selectedCategory === "all"
      ? features
      : features.filter(
          (feature) => feature.category.slug === selectedCategory,
        );

  if (isError && !data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <p className="text-muted-foreground">
          تعذر تحميل المميزات حالياً. يرجى المحاولة مرة أخرى.
        </p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="mt-4 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground"
        >
          إعادة المحاولة
        </button>
      </div>
    );
  }

  return (
    <>
      {isLoading ? (
        <div className="mx-auto mb-8 flex max-w-5xl justify-center gap-2 px-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-10 w-32 animate-pulse rounded-xl bg-muted"
            />
          ))}
        </div>
      ) : (
        <div className="mx-auto mb-8 flex max-w-5xl flex-wrap justify-center gap-2 px-4">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            aria-pressed={selectedCategory === "all"}
            className={`rounded-xl px-5 py-2.5 text-sm font-bold shadow-sm transition-all ${
              selectedCategory === "all"
                ? "bg-primary text-primary-foreground shadow-glow-primary"
                : "border border-border bg-card text-foreground hover:bg-muted"
            }`}
          >
            الكل <span className="ms-1 opacity-70">{features.length}</span>
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.slug)}
              aria-pressed={selectedCategory === category.slug}
              className={`rounded-xl px-5 py-2.5 text-sm font-bold shadow-sm transition-all ${
                selectedCategory === category.slug
                  ? "bg-primary text-primary-foreground shadow-glow-primary"
                  : "border border-border bg-card text-foreground hover:bg-muted"
              }`}
            >
              {category.name}
              <span className="ms-1 opacity-70">{category.features_count}</span>
            </button>
          ))}
        </div>
      )}

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        {isLoading
          ? [1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-64 animate-pulse rounded-2xl border bg-muted/50"
              />
            ))
          : filteredFeatures.map((feature, index) => {
              const Icon =
                FEATURE_ICONS[feature.icon] ?? FEATURE_ICON_FALLBACK;
              return (
                <motion.article
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/50"
                >
                  <div>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary transition-transform group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </div>
                    {feature.badge && (
                      <span className="mb-2 inline-block rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal">
                        {feature.badge}
                      </span>
                    )}
                    <h3 className="mb-2 text-xl font-bold text-heading">
                      {feature.title}
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                  <Link
                    href="https://saleszawy.com/register_company"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 border-t border-border pt-4 text-sm font-bold text-primary"
                  >
                    <span>{feature.cta.label || "اكتشف المزيد"}</span>
                    <LuArrowLeft className="size-4" />
                  </Link>
                </motion.article>
              );
            })}
        {!isLoading && filteredFeatures.length === 0 && (
          <p className="col-span-full py-12 text-center text-muted-foreground">
            لا توجد مميزات ضمن هذا التصنيف حالياً.
          </p>
        )}
      </div>

      <div className="mx-auto mt-12 max-w-5xl rounded-3xl border border-border bg-gradient-brand-soft p-8 px-4 text-center sm:px-8">
        <h2 className="mb-3 text-2xl font-bold text-heading sm:text-3xl">
          جاهز لنقل مبيعاتك إلى المستوى التالي؟
        </h2>
        <p className="mx-auto mb-6 max-w-xl text-muted-foreground">
          ابدأ الآن تجربتك المجانية واكتشف كيف يغير سيلزواي طريقة عمل فريقك بالكامل.
        </p>
        <Link
          href="/about"
          className="inline-flex items-center justify-center rounded-xl bg-primary px-7 py-3 font-bold text-primary-foreground shadow-glow-primary transition-all hover:opacity-95"
        >
          احجز استشارة مجانية الآن
        </Link>
      </div>
    </>
  );
}
