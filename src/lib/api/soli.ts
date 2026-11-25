import { postApi } from "./axios.client";
import type { AxiosRequestOptions } from "@/types/api";
import type { SoliDemoRequest, SoliDemoResponse } from "@/types/soli";

export async function testSoliDemo(
  message: string,
  businessType = "b2b",
  options: AxiosRequestOptions = {}
): Promise<SoliDemoResponse> {
  const payload: SoliDemoRequest = {
    message,
    business_type: businessType,
  };

  return postApi<SoliDemoResponse, SoliDemoRequest>(
    "/soli-demo",
    payload,
    options
  );
}