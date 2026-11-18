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
