"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
} from "react";
import { LuSend } from "react-icons/lu";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  submitContactRequestAction,
  type ContactRequestState,
} from "../actions";

interface AboutFormProps {
  formTitle?: string;
  submitLabel?: string;
  source?: "home" | "about";
  nameLabel?: string;
  namePlaceholder?: string;
  phoneLabel?: string;
  phonePlaceholder?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  showMessageField?: boolean;
  openInNewTab?: boolean;
}

function isSafeWhatsappUrl(url?: string): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function AboutForm({
  formTitle = "أرسل استفسارك وسنعاود الاتصال بك فوراً",
  submitLabel = "إرسال الاستفسار والتواصل عبر الواتساب",
  source = "about",
  nameLabel = "الاسم الكريم",
  namePlaceholder = "مثال: أحمد محمد",
  phoneLabel = "رقم الهاتف / الواتساب",
  phonePlaceholder = "+20 1xx xxx xxxx",
  messageLabel = "رسالتك (اختياري)",
  messagePlaceholder = "اكتب رسالتك أو تفاصيل استفسارك...",
  showMessageField = false,
  openInNewTab = false,
}: AboutFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const whatsappTab = useRef<Window | null>(null);
  const handledSuccessRef = useRef<string | null>(null);

  const [state, formAction, isPending] = useActionState<
    ContactRequestState,
    FormData
  >(submitContactRequestAction, { success: null, message: "" });

  useEffect(() => {
    if (state.success === null) return;

    const tab = whatsappTab.current;
    whatsappTab.current = null;

    if (state.success) {
      const targetUrl = isSafeWhatsappUrl(state.whatsappUrl)
        ? state.whatsappUrl
        : null;

      // Prevent duplicate redirects if React re-renders with the same state
      const guardKey = `${state.message}::${targetUrl ?? ""}`;
      if (handledSuccessRef.current === guardKey) {
        if (tab && !tab.closed) tab.close();
        return;
      }
      handledSuccessRef.current = guardKey;

      if (targetUrl) {
        if (openInNewTab && tab && !tab.closed) {
          tab.location.assign(targetUrl);
          return;
        }

        if (tab && !tab.closed) {
          tab.close();
        }

        window.location.assign(targetUrl);
      } else if (tab && !tab.closed) {
        tab.close();
      }
    } else {
      handledSuccessRef.current = null;
      if (tab && !tab.closed) {
        tab.close();
      }

      toast.error(state.message || "حدث خطأ أثناء إرسال الطلب.", {
        position: source === "home" ? "bottom-left" : undefined,
      });
    }
  }, [openInNewTab, source, state]);

  function onSubmit() {
    handledSuccessRef.current = null;
    if (!openInNewTab) return;

    const tab = window.open("", "_blank");
    whatsappTab.current = tab;
  }

  return (
    <form
      action={formAction}
      onSubmit={onSubmit}
      className="flex flex-col gap-5 rounded-3xl border bg-background/70 p-6 backdrop-blur sm:p-8"
    >
      <input type="hidden" name="source" value={source} />
      <input type="hidden" name="website" value="" />
      <h3 className="text-xl font-black">{formTitle}</h3>

      <div className="flex flex-col gap-2">
        <Label htmlFor="cname" className="font-bold">
          {nameLabel} *
        </Label>
        <Input
          id="cname"
          name="name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={namePlaceholder}
          className="h-12 rounded-xl bg-card"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="cphone" className="font-bold">
          {phoneLabel} *
        </Label>
        <Input
          id="cphone"
          name="phone"
          required
          type="tel"
          dir="ltr"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder={phonePlaceholder}
          className="h-12 rounded-xl bg-card text-end font-en"
        />
      </div>

      {showMessageField && (
        <div className="flex flex-col gap-2">
          <Label htmlFor="cmessage" className="font-bold">
            {messageLabel}
          </Label>
          <textarea
            id="cmessage"
            name="message"
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={messagePlaceholder}
            className="w-full resize-y rounded-xl border border-input bg-card px-3 py-3 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>
      )}

      <Button
        type="submit"
        variant="hero"
        size="xl"
        className="mt-2 h-auto min-h-14 w-full whitespace-normal px-3 py-3 text-sm leading-5 xl:h-14 xl:whitespace-nowrap xl:px-8 xl:py-0 xl:text-base"
        disabled={isPending}
      >
        <LuSend /> {isPending ? "جاري الإرسال..." : submitLabel}
      </Button>
    </form>
  );
}