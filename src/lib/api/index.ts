export * from "./axios.client";
export * from "./query-keys";
export * from "./plans";
export * from "./posts";
export * from "./faqs";
export * from "./leads";
export * from "./soli";
export * from "./layout";
export * from "./pages";

import { getPlans } from "./plans";
import { getPosts, getPostBySlug } from "./posts";
import { getFaqs } from "./faqs";
import { submitLead } from "./leads";
import { testSoliDemo } from "./soli";

export const api = {
  getPlans,
  getPosts,
  getPostBySlug,
  getFaqs,
  submitLead,
  testSoliDemo,
};