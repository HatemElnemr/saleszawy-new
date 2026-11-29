"use client";

import {
  useActionState,
  useEffect,
  useState,
  type FormEvent,
} from "react";
import { LuSend } from "react-icons/lu";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { WHATSAPP_URL } from "@/config/site";
import { submitAboutLead, type AboutLeadState } from "../actions";

interface AboutFormProps {
  message?: string;
  formTitle?: string;
  submitLabel?: string;
  source?: string;
  whatsappUrl?: string;
  nameLabel?: string;
  namePlaceholder?: string;
  phoneLabel?: string;
  phonePlaceholder?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  showMessageField?: boolean;
}

export function AboutForm({
  message = "أود التعرف أكثر على خدماتكم وطلب استشارة.",
  formTitle = "أرسل استفسارك وسنعاود الاتصال بك فوراً",
  submitLabel = "إرسال الاستفسار والتواصل عبر الواتساب",
  source = "about",
  whatsappUrl = WHATSAPP_URL,
  nameLabel = "الاسم الكريم",
  namePlaceholder = "مثال: أحمد محمد",
  phoneLabel = "رقم الهاتف / الواتساب",
  phonePlaceholder = "+20 1xx xxx xxxx",
  messageLabel = "رسالتك (اختياري)",
  messagePlaceholder = "اكتب رسالتك أو تفاصيل استفسارك...",
  showMessageField = false,
}: AboutFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [state, formAction, isPending] = useActionState<AboutLeadState, FormData>(
    submitAboutLead,
    { success: null, message: "" },
  );

  useEffect(() => {
    if (state.success === null) return;
    if (state.success) {
      toast.success(state.message, {
        position: source === "home" ? "bottom-left" : undefined,
      });
    } else {
      toast.error(state.message, {
        position: source === "home" ? "bottom-left" : undefined,
      });
    }
  }, [source, state]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    if (source === "home") {
      return;
    }

    const formData = new FormData(event.currentTarget);
    const submittedName = String(formData.get("name") ?? "");
    const submittedPhone = String(formData.get("phone") ?? "");
    const submittedMessage = String(formData.get("message") ?? "").trim();
    const text = encodeURIComponent(
      `مرحباً سيلزواي 👋\nأنا: ${submittedName}\nرقمي: ${submittedPhone}\n${submittedMessage || message}`,
    );
    const separator = whatsappUrl.includes("?") ? "&" : "?";
    window.open(`${whatsappUrl}${separator}text=${text}`, "_blank");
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
        <LuSend /> {submitLabel}
      </Button>
    </form>
  );
}
