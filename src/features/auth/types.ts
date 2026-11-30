import type { AuthUser } from "@/types/auth";

export interface LoginState {
  success?: boolean;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface RegisterState {
  success?: boolean;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface ProfileState {
  success?: boolean;
  message?: string;
  user?: AuthUser | null;
  errors?: Record<string, string[]>;
}

export interface LogoutState {
  success?: boolean;
  message?: string;
}

export interface RefreshState {
  success?: boolean;
  message?: string;
}

export interface ForgotPasswordState {
  success?: boolean;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface ResetPasswordState {
  success?: boolean;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface ChangePasswordState {
  success?: boolean;
  message?: string;
  errors?: Record<string, string[]>;
}
