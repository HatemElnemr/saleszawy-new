export const AUTH_TOKEN_COOKIE = "saleszawy_auth_token";
export const AUTH_DEVICE_NAME = "web";

export interface AuthUser {
  id?: string | number;
  name?: string;
  email?: string;
  [key: string]: unknown;
}

export interface LoginPayload {
  email: string;
  password: string;
  device_name: typeof AUTH_DEVICE_NAME;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  device_name: typeof AUTH_DEVICE_NAME;
}

export interface ForgotPasswordPayload {
  email: string;
  device_name: typeof AUTH_DEVICE_NAME;
}

export interface ResetPasswordPayload {
  token: string;
  email: string;
  password: string;
  password_confirmation: string;
  device_name: typeof AUTH_DEVICE_NAME;
}

export interface ChangePasswordPayload {
  current_password: string;
  password: string;
  password_confirmation: string;
}

/**
 * Auth endpoints may wrap their payload in the standard API envelope, return
 * the token at the top level, or nest the user under `data.user`. Keeping the
 * shape permissive lets the API layer normalize all three cases in one place.
 */
export interface AuthEnvelope {
  success?: boolean;
  message?: string;
  token?: string;
  access_token?: string;
  plain_text_token?: string;
  user?: AuthUser;
  data?: AuthUser | AuthEnvelope | string | null;
  errors?: Record<string, unknown>;
  [key: string]: unknown;
}
