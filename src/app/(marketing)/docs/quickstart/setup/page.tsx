import React from "react";
import Link from "next/link";
import {
  LuServer,
  LuMic,
  LuMessageSquare,
  LuVideo,
  LuChevronLeft,
} from "react-icons/lu";
import { PiGearSix } from "react-icons/pi";

export default function SetupDocsPage() {
  return (
    <div className="min-h-screen px-6 pt-10 pb-20 md:px-12 lg:px-16 xl:px-20 animate-in fade-in duration-500">
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-[13px] text-muted-foreground">
        <Link className="transition-colors hover:text-heading" href="/docs">
          التوثيق
        </Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <Link
          className="transition-colors hover:text-heading"
          href="/docs/quickstart"
        >
          البدء السريع
        </Link>
        <LuChevronLeft className="h-3 w-3 text-muted-foreground/50" />
        <span className="text-heading font-medium">إعداد النظام</span>
      </nav>

      {/* Meta Info Bar */}
      <div className="mb-8 flex flex-wrap items-center gap-3 text-[12px]">
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground">
          🕐 4 دقائق قراءة
        </span>
        <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-muted-foreground">
          📅 آخر تحديث: أبريل 2026
        </span>
      </div>

      <div className="space-y-12">
        {/* Header Section */}
        <div className="mb-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-400">
            <PiGearSix className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-[32px] sm:text-[36px] md:text-[48px] leading-tight font-black text-heading">
            إعداد النظام والتكاملات
          </h1>
          <p className="max-w-[600px] text-[15px] sm:text-[17px] leading-[1.8] text-muted-foreground">
            قم بضبط إعدادات الذكاء الاصطناعي، أدوات الصوت، وربط قنوات الاتصال
            لضمان سير العمل بسلاسة.
          </p>
        </div>

        {/* Grid Options Sections */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-12">
          {/* Card 1: Failover */}
          <div className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                <LuServer className="h-5 w-5" />
              </div>
              <h3 className="text-[16px] font-bold text-heading">
                التبديل الذكي (Failover)
              </h3>
            </div>
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              يتم ربط مفاتيح الذكاء الاصطناعي (
              <span className="font-mono text-xs text-primary">API Keys</span>)
              وتفعيل خاصية{" "}
              <strong className="text-heading font-bold">
                &quot;التبديل الذكي&quot; (Multi-Token Failover)
              </strong>{" "}
              التي تنقل العمل للسيرفر البديل فوراً في حال تعطل أي سيرفر (مثل
              OpenAI أو Gemini) لضمان عدم توقف المبيعات.
            </p>
          </div>

          {/* Card 2: Voice Messages */}
          <div className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <LuMic className="h-5 w-5" />
              </div>
              <h3 className="text-[16px] font-bold text-heading">
                الرسائل الصوتية
              </h3>
            </div>
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              يتم إعداد خدمة{" "}
              <strong className="text-heading font-bold">Eleven Labs</strong>{" "}
              للرسائل الصوتية مع إمكانية تحديد ميزانية استخدام (
              <span className="font-mono text-xs text-primary">
                Budget Limit
              </span>
              ) لكل موظف للسيطرة على التكاليف وضمان الاستخدام الأمثل.
            </p>
          </div>

          {/* Card 3: WhatsApp Integration */}
          <div className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10 text-green-400">
                <LuMessageSquare className="h-5 w-5" />
              </div>
              <h3 className="text-[16px] font-bold text-heading">
                دمج الواتساب
              </h3>
            </div>
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              يتم ربط{" "}
              <strong className="text-heading font-bold">WhatsBots</strong> لدمج
              وإدارة أرقام الواتساب المركزية الخاصة بالشركة، مما يتيح التحكم
              الكامل في قنوات التواصل من لوحة تحكم واحدة.
            </p>
          </div>

          {/* Card 4: Automatic Meetings */}
          <div className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                <LuVideo className="h-5 w-5" />
              </div>
              <h3 className="text-[16px] font-bold text-heading">
                الاجتماعات التلقائية
              </h3>
            </div>
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              يتم دمج حسابات{" "}
              <strong className="text-heading font-bold">Zoom</strong> و{" "}
              <strong className="text-heading font-bold">Google Meet</strong>{" "}
              ليقوم النظام بجدولة الاجتماعات تلقائياً مع العملاء وإرسال الروابط
              مباشرة.
            </p>
          </div>
        </div>
      </div>

      {/* Footer Navigation Next/Prev Links */}
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
        <Link
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:bg-card/80"
          href="/docs/quickstart/register"
        >
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 rtl:rotate-180" />
          <div>
            <div className="mb-0.5 text-[11px] text-muted-foreground">
              السابق
            </div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              إنشاء حساب
            </div>
          </div>
        </Link>
        <Link
          className="group flex items-center justify-end gap-4 rounded-2xl border border-border bg-card p-5 text-left transition-all hover:border-primary/40 hover:bg-card/80"
          href="/docs/quickstart/first-chat"
        >
          <div className="text-right">
            <div className="mb-0.5 text-[11px] text-muted-foreground">
              التالي
            </div>
            <div className="text-[14px] font-semibold text-heading group-hover:text-primary transition-colors">
              أول محادثة مع AI
            </div>
          </div>
          <LuChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
