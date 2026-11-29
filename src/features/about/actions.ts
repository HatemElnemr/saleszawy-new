"use server";

import { api } from "@/lib/api";

export interface ContactRequestState {
  success: boolean | null;
  message: string;
  whatsappUrl?: string;
}

export async function submitContactRequestAction(
  _previousState: ContactRequestState,
  formData: FormData,
): Promise<ContactRequestState> {
  const name = formData.get("name");
  const phone = formData.get("phone");
  const message = formData.get("message");
  const source = formData.get("source");
  const website = formData.get("website");

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof phone !== "string" ||
    !phone.trim() ||
    (source !== "home" && source !== "about")
  ) {
    return {
      success: false,
      message: "يرجى إدخال الاسم ورقم الهاتف والمحاولة مرة أخرى.",
    };
  }

  try {
    const result = await api.submitContactRequest({
      name: name.trim(),
      phone: phone.trim(),
      message: typeof message === "string" ? message.trim() : "",
      source,
      website: typeof website === "string" ? website : "",
    });

    return {
      success: result.success,
      message: result.message,
      whatsappUrl: result.data?.whatsapp_url,
    };
  } catch (error) {
    console.error(
      `Failed to submit the ${source}-page contact request.`,
      error,
    );
    return {
      success: false,
      message: "تعذر إرسال الاستفسار. حاول مرة أخرى أو تواصل معنا عبر واتساب.",
    };
  }
}
