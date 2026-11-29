import { postApiRaw } from "./axios.client";
import type { AxiosRequestOptions } from "@/types/api";
import type {
  ContactRequestResponse,
  SubmitContactRequestPayload,
} from "@/types/contact-request";

export async function submitContactRequest(
  payload: SubmitContactRequestPayload,
  options: AxiosRequestOptions = {},
): Promise<ContactRequestResponse> {
  const response = await postApiRaw<unknown, SubmitContactRequestPayload>(
    "/contact-requests",
    payload,
    options,
  );
  const result = isContactRequestResponse(response)
    ? response
    : isRecord(response) && isContactRequestResponse(response.data)
      ? response.data
      : null;

  if (!result) {
    throw new Error(
      "The contact request endpoint returned an invalid response.",
    );
  }

  return result;
}

function isContactRequestResponse(
  value: unknown,
): value is ContactRequestResponse {
  return (
    isRecord(value) &&
    typeof value.success === "boolean" &&
    typeof value.message === "string"
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
