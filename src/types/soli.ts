export interface SoliDemoRequest {
  message: string;
  business_type?: string;
}

export interface SoliDemoResponse {
  reply: string;
  suggested_stage: string;
}
