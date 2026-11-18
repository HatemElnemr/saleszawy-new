import { fetchApi } from "./client";
import type { SubmitLeadPayload, LeadSubmissionResponse } from "@/types/lead";

export async function submitLead(data: SubmitLeadPayload): Promise<LeadSubmissionResponse> {
  return fetchApi<LeadSubmissionResponse>("/leads", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
