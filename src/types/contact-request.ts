export interface SubmitContactRequestPayload {
  name: string;
  phone: string;
  message: string;
  source: string;
  website: string;
}

export interface ContactRequestResponse {
  success: boolean;
  message: string;
  data?: {
    whatsapp_url?: string;
  };
  meta?: Record<string, unknown>;
}
