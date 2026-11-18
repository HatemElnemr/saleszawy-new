"use client";

import { useState } from "react";
import { LuCheck, LuLink } from "react-icons/lu";
import { toast } from "sonner";

export function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("تم نسخ رابط المقال إلى الحافظة!");
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopyLink}
      className="px-3 py-2 rounded-xl text-xs font-bold bg-card hover:bg-muted text-muted-foreground hover:text-heading border border-border flex items-center gap-1.5 transition-all shadow-card cursor-pointer"
    >
      {copied ? <LuCheck className="text-teal text-xs" /> : <LuLink className="text-xs" />}
      <span className="hidden sm:inline">{copied ? "تم النسخ!" : "نسخ الرابط"}</span>
    </button>
  );
}
