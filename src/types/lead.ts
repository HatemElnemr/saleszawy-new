export interface SubmitLeadPayload {
  name: string;
  phone: string;
  company_name?: string;
  team_size?: string;
  notes?: string;
}

export interface LeadSubmissionResponse {
  success: boolean;
  message: string;
}
