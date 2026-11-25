"use client";

import { useActionState, useEffect, useState, type FormEvent } from "react";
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
  whatsappUrl?: string;
}

export function AboutForm({
  message = "أود التعرف أكثر على خدماتكم وطلب استشارة.",
  formTitle = "أرسل استفسارك وسنعاود الاتصال بك فوراً",
  submitLabel = "إرسال الاستفسار والتواصل عبر الواتساب",
  whatsappUrl = WHATSAPP_URL,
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
      toast.success(state.message);
    } else {
      toast.error(state.message);
    }
  }, [state]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const formData = new FormData(event.currentTarget);
    const submittedName = String(formData.get("name") ?? "");
    const submittedPhone = String(formData.get("phone") ?? "");
    const text = encodeURIComponent(
      `مرحباً سيلزواي 👋\nأنا: ${submittedName}\nرقمي: ${submittedPhone}\n${message}`,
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
      <h3 className="text-xl font-black">{formTitle}</h3>
      <div className="flex flex-col gap-2">
        <Label htmlFor="cname" className="font-bold">
          الاسم الكريم *
        </Label>
        <Input
          id="cname"
          name="name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="مثال: أحمد محمد"
          className="h-12 rounded-xl bg-card"
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="cphone" className="font-bold">
          رقم الهاتف / الواتساب *
        </Label>
        <Input
          id="cphone"
          name="phone"
          required
          type="tel"
          dir="ltr"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="+20 1xx xxx xxxx"
          className="h-12 rounded-xl bg-card text-end font-en"
        />
      </div>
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
