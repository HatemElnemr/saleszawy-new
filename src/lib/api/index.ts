export * from "./axios.client";
export * from "./query-keys";
export * from "./plans";
export * from "./posts";
export * from "./leads";
export * from "./soli";
export * from "./layout";
export * from "./pages";

import { getPlans } from "./plans";
import { getPostBySlug } from "./posts";
import { submitLead } from "./leads";
import { testSoliDemo } from "./soli";

export const api = {
  getPlans,
  getPostBySlug,
  submitLead,
  testSoliDemo,
};