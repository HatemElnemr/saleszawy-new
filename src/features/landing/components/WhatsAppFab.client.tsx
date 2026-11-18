"use client";

import { motion } from "framer-motion";
import { LuMessageCircle } from "react-icons/lu";
import { WHATSAPP_URL } from "@/config/site";

export function WhatsAppFab() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, type: "spring" }}
      className="group fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full bg-success p-3.5 text-primary-foreground shadow-glow-teal transition-all hover:pe-5"
      aria-label="تواصل مع مستشار المبيعات"
    >
      <span className="absolute inset-0 -z-10 animate-ping-soft rounded-full bg-success/40" />
      <LuMessageCircle className="size-6" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-500 group-hover:max-w-56">
        تواصل مع مستشار المبيعات
      </span>
    </motion.a>
  );
}
