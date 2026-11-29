"use server";

import { api } from "@/lib/api";

export interface AboutLeadState {
  success: boolean | null;
  message: string;
}

export async function submitAboutLead(
  _previousState: AboutLeadState,
  formData: FormData,
): Promise<AboutLeadState> {
  const name = formData.get("name");
  const phone = formData.get("phone");
  const notes = formData.get("message");
  const source = formData.get("source");
  const website = formData.get("website");

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof phone !== "string" ||
    !phone.trim()
  ) {
    return {
      success: false,
      message: "يرجى إدخال الاسم ورقم الهاتف.",
    };
  }

  try {
    if (source === "home") {
      const result = await api.submitContactRequest({
        name: name.trim(),
        phone: phone.trim(),
        message: typeof notes === "string" ? notes.trim() : "",
        source: "home",
        website: typeof website === "string" ? website : "",
      });

      return {
        success: result.success,
        message: result.message,
      };
    }

    const result = await api.submitLead({
      name: name.trim(),
      phone: phone.trim(),
      ...(typeof notes === "string" && notes.trim()
        ? { notes: notes.trim() }
        : {}),
    });

    return {
      success: result.success,
      message: result.message,
    };
  } catch (error) {
    console.error(
      source === "home"
        ? "Failed to submit the home-page contact request."
        : "Failed to submit the about-page lead.",
      error,
    );
    return {
      success: false,
      message: "تعذر إرسال الاستفسار. حاول مرة أخرى أو تواصل معنا عبر واتساب.",
    };
  }
}
