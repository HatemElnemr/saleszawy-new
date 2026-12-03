export * from "./axios.client";
export * from "./query-keys";
export * from "./plans";
export * from "./posts";
export * from "./contact-requests";
export * from "./leads";
export * from "./soli";
export * from "./layout";
export * from "./pages";
export * from "./docs";
export * from "./features";
export * from "./auth";
export * from "./comments";

import { getPlans } from "./plans";
import { getPostBySlug } from "./posts";
import { getPosts } from "./posts";
import { submitContactRequest } from "./contact-requests";
import { submitLead } from "./leads";
import { testSoliDemo } from "./soli";
import { getFeatures, getPublishedFeature } from "./features";
import {
  changePasswordRequest,
  forgotPasswordRequest,
  getAuthProfile,
  loginRequest,
  logoutRequest,
  refreshRequest,
  registerRequest,
  resetPasswordRequest,
} from "./auth";
import { createPostComment, getPostComments } from "./comments";

export const api = {
  getPlans,
  getPostBySlug,
  getPosts,
  submitContactRequest,
  submitLead,
  testSoliDemo,
  getFeatures,
  getPublishedFeature,
  loginRequest,
  registerRequest,
  getAuthProfile,
  logoutRequest,
  refreshRequest,
  forgotPasswordRequest,
  resetPasswordRequest,
  changePasswordRequest,
  getPostComments,
  createPostComment,
};
