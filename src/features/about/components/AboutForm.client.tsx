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
}: AboutFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const whatsappTab = useRef<Window | null>(null);
  const [state, formAction, isPending] = useActionState<
    ContactRequestState,
    FormData
  >(
    submitContactRequestAction,
    { success: null, message: "" },
  );

  useEffect(() => {
    if (state.success === null) return;

    if (state.success) {
      if (source === "home") {
        const tab = whatsappTab.current;
        whatsappTab.current = null;

        if (state.whatsappUrl && tab && !tab.closed) {
          tab.location.replace(state.whatsappUrl);
          return;
        }

        if (tab && !tab.closed) tab.close();

        if (state.whatsappUrl) {
          toast.error("تعذر فتح واتساب تلقائياً. اضغط للمتابعة.", {
            position: "bottom-left",
            action: {
              label: "فتح واتساب",
              onClick: () => {
                window.open(
                  state.whatsappUrl,
                  "_blank",
                  "noopener,noreferrer",
                );
              },
            },
          });
        } else {
          toast.error("تم استلام طلبك، لكن تعذر فتح رابط واتساب.", {
            position: "bottom-left",
          });
        }

        return;
      }

      toast.success(state.message, {
        ...(state.whatsappUrl
          ? {
              action: {
                label: "التواصل عبر واتساب",
                onClick: () => {
                  window.open(
                    state.whatsappUrl,
                    "_blank",
                    "noopener,noreferrer",
                  );
                },
              },
            }
          : {}),
      });
    } else {
      toast.error(state.message, {
        position: source === "home" ? "bottom-left" : undefined,
      });
    }
  }, [source, state]);

  function onSubmit() {
    if (source !== "home") return;

    const tab = window.open("about:blank", "_blank");
    if (tab) tab.opener = null;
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
