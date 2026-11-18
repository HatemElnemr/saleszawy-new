"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FEATURE_TABS,
  PRODUCT_FEATURES,
  type FeatureTab,
} from "@/features/features/data/features";

export function FeatureTabs() {
  const [activeTab, setActiveTab] = useState<FeatureTab["id"]>("all");
  const filteredFeatures =
    activeTab === "all"
      ? PRODUCT_FEATURES
      : PRODUCT_FEATURES.filter((feature) => feature.category === activeTab);

  return (
    <>
      <div className="mb-12 flex max-w-5xl flex-wrap justify-center gap-2 px-4 mx-auto">
        {FEATURE_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-xl px-5 py-2.5 text-sm font-bold shadow-sm transition-all ${
              activeTab === tab.id
                ? "bg-primary text-primary-foreground shadow-glow-primary"
                : "border border-border bg-card text-foreground hover:bg-muted"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        {filteredFeatures.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-8 shadow-card transition-all hover:border-primary/50"
            >
              <div>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="mb-3 inline-block rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal">
                  {feature.highlight}
                </span>
                <h3 className="mb-3 text-xl font-bold text-heading">{feature.title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
              <div className="flex items-center gap-2 border-t border-border pt-4 text-sm font-bold text-primary">
                <span>اكتشف المزيد</span>
                <span className="rtl:rotate-180">←</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mx-auto mt-20 max-w-5xl rounded-3xl border border-border bg-gradient-brand-soft p-10 px-4 text-center sm:px-10">
        <h2 className="mb-4 text-2xl font-bold text-heading sm:text-3xl">
          جاهز لنقل مبيعاتك إلى المستوى التالي؟
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
          ابدأ الآن تجربتك المجانية واكتشف كيف يغير سيلزواي طريقة عمل فريقك بالكامل.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-xl bg-primary px-8 py-4 font-bold text-primary-foreground shadow-glow-primary transition-all hover:opacity-95"
        >
          احجز استشارة مجانية الآن
        </Link>
      </div>
    </>
  );
}
