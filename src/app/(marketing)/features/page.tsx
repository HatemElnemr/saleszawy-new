"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { HiCheckCircle, HiBolt, HiChatBubbleLeftRight, HiPhone, HiCpuChip, HiShieldCheck } from "react-icons/hi2";
import Link from "next/link";

const featureTabs = [
  { id: "all", label: "الكل" },
  { id: "whatsapp", label: "إدارة الواتساب الموحدة" },
  { id: "ai", label: "المساعد الذكي (Soli AI)" },
  { id: "pbx", label: "السنترال السحابي (IP-PBX)" },
  { id: "crm", label: "خطوط أنابيب المبيعات" },
];

const featuresList = [
  {
    id: 1,
    category: "whatsapp",
    title: "صندوق وارد موحد لفريق المبيعات",
    description: "استقبل جميع محادثات العملاء من أرقام واتساب متعددة في لوحة تحكم واحدة مع توزيع تلقائي ذكي على المندوبين.",
    icon: HiChatBubbleLeftRight,
    highlight: "بدون حد أقصى للأجهزة",
  },
  {
    id: 2,
    category: "ai",
    title: "مساعد مبيعات آلي يعمل بالذكاء الاصطناعي",
    description: "Soli AI يرد على استفسارات العملاء على مدار الساعة، يصنف نوايا الشراء، ويؤهل العملاء المحتملين قبل تحويلهم للبشر.",
    icon: HiCpuChip,
    highlight: "دعم لغة عربية فصحى وعامية",
  },
  {
    id: 3,
    category: "pbx",
    title: "ربط كامل مع سنترال Yeastar P-Series",
    description: "اتصال بنقرة واحدة (Click-to-Call)، تسجيل المكالمات تلقائياً، وظهور بطاقة العميل على الشاشة فور رنين الهاتف.",
    icon: HiPhone,
    highlight: "تكامل مباشر مع IP-PBX",
  },
  {
    id: 4,
    category: "crm",
    title: "إدارة العملاء المحتملين (Leads Pipeline)",
    description: "تابع رحلة كل عميل من أول رسالة وحتى إتمام التعاقد عبر مراحل مرئية وسهلة التخصيص.",
    icon: HiBolt,
    highlight: "تحديثات لحظية للبيانات",
  },
  {
    id: 5,
    category: "whatsapp",
    title: "الردود السريعة والقوالب المعتمدة",
    description: "أرسل عروض الأسعار والكتالوجات بنقرة زر واحدة باستخدام قوالب واتساب الرسمية المعتمدة.",
    icon: HiCheckCircle,
    highlight: "سرعة في الرد بنسبة 300%",
  },
  {
    id: 6,
    category: "crm",
    title: "أمان تامة وعزل بيانات (Multi-Tenant)",
    description: "تشفير كامل للبيانات بقوة 256-bit SSL مع استضافة آمنة تضمن خصوصية شركتك وعملائك بالكامل.",
    icon: HiShieldCheck,
    highlight: "حماية مطابقة للمعايير العالمية",
  },
];

export default function SolutionsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredFeatures = activeTab === "all" 
    ? featuresList 
    : featuresList.filter((f) => f.category === activeTab);

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-soft text-primary text-sm font-bold mb-4">
          <HiBolt className="w-4 h-4" />
          <span>إمكانيات منظومة سيلزواي</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-heading mb-6">
          كل ما تحتاجه لمضاعفة مبيعاتك في <span className="text-gradient-brand">منصة واحدة</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
          ودّع تشتت التطبيقات المنفصلة. امنح فريق مبيعاتك الأدوات الفائقة لإدارة العملاء، الرد الآلي، وتحويل المحادثات إلى أرباح حقيقية.
        </p>
      </div>

      {/* Tabs Filter */}
      <div className="max-w-5xl mx-auto px-4 mb-12 flex flex-wrap justify-center gap-2">
        {featureTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all shadow-sm ${
              activeTab === tab.id
                ? "bg-primary text-primary-foreground shadow-glow-primary"
                : "bg-card text-foreground hover:bg-muted border border-border"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredFeatures.map((feat, index) => {
          const Icon = feat.icon;
          return (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-card rounded-2xl p-8 border border-border shadow-card hover:border-primary/50 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary-soft text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="inline-block text-xs font-bold text-teal bg-teal-soft px-3 py-1 rounded-full mb-3">
                  {feat.highlight}
                </span>
                <h3 className="text-xl font-bold text-heading mb-3">{feat.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{feat.description}</p>
              </div>
              <div className="pt-4 border-t border-border flex items-center gap-2 text-primary font-bold text-sm">
                <span>اكتشف المزيد</span>
                <span className="rtl:rotate-180">←</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="max-w-5xl mx-auto px-4 mt-20 text-center bg-gradient-brand-soft rounded-3xl p-10 border border-border">
        <h2 className="text-2xl sm:text-3xl font-bold text-heading mb-4">جاهز لنقل مبيعاتك إلى المستوى التالي؟</h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">ابدأ الآن تجربتك المجانية واكتشف كيف يغير سيلزواي طريقة عمل فريقك بالكامل.</p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold shadow-glow-primary hover:opacity-95 transition-all"
        >
          احجز استشارة مجانية الآن
        </Link>
      </div>
    </div>
  );
}