import { fetchApi } from "./client";
import type { SoliDemoResponse } from "@/types/soli";

export async function testSoliDemo(message: string, business_type = "b2b"): Promise<SoliDemoResponse> {
  return fetchApi<SoliDemoResponse>("/soli-demo", {
    method: "POST",
    body: JSON.stringify({ message, business_type }),
  });
}
