import { postApi } from "./axios.client";
import type { AxiosRequestOptions } from "@/types/api";
import type {
  LeadSubmissionResponse,
  SubmitLeadPayload,
} from "@/types/lead";

export async function submitLead(
  payload: SubmitLeadPayload,
  options: AxiosRequestOptions = {}
): Promise<LeadSubmissionResponse> {
  return postApi<LeadSubmissionResponse, SubmitLeadPayload>(
    "/leads",
    payload,
    options
  );
}