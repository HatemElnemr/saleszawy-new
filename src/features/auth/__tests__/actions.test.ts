import { beforeEach, describe, expect, it, vi } from "vitest";

import { ApiClientError } from "@/lib/api/axios.client";
import { AUTH_TOKEN_COOKIE } from "@/types/auth";

const TOKEN = "1|plain-token-abc123456789";

const mocks = vi.hoisted(() => ({
  loginRequest: vi.fn(),
  registerRequest: vi.fn(),
  getAuthProfile: vi.fn(),
  logoutRequest: vi.fn(),
  refreshRequest: vi.fn(),
  forgotPasswordRequest: vi.fn(),
  resetPasswordRequest: vi.fn(),
  changePasswordRequest: vi.fn(),
  cookieGet: vi.fn(),
  cookieSet: vi.fn(),
  cookieDelete: vi.fn(),
}));

vi.mock("@/lib/api", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/api")>();

  return {
    ...actual,
    loginRequest: mocks.loginRequest,
    registerRequest: mocks.registerRequest,
    getAuthProfile: mocks.getAuthProfile,
    logoutRequest: mocks.logoutRequest,
    refreshRequest: mocks.refreshRequest,
    forgotPasswordRequest: mocks.forgotPasswordRequest,
    resetPasswordRequest: mocks.resetPasswordRequest,
    changePasswordRequest: mocks.changePasswordRequest,
  };
});

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: mocks.cookieGet,
    set: mocks.cookieSet,
    delete: mocks.cookieDelete,
  }),
}));

import {
  changePasswordAction,
  forgotPasswordAction,
  getCurrentUserAction,
  loginAction,
  logoutAction,
  refreshSessionAction,
  registerAction,
  resetPasswordAction,
} from "../actions";

beforeEach(() => {
  for (const mock of Object.values(mocks)) {
    mock.mockReset();
  }

  mocks.cookieGet.mockReturnValue(undefined);
  mocks.cookieSet.mockResolvedValue(undefined);
  mocks.cookieDelete.mockResolvedValue(undefined);
});

describe("auth actions", () => {
  it("logs in with the exact API payload and stores the token", async () => {
    mocks.loginRequest.mockResolvedValue({
      success: true,
      message: "تم تسجيل الدخول",
      data: { token: TOKEN, user: { id: 1, name: "Osama" } },
    });

    const formData = new FormData();
    formData.set("email", "osama@example.com");
    formData.set("password", "Str0ng-Passw0rd!");
    formData.set("device_name", "web");
    formData.set("rememberMe", "true");

    const result = await loginAction(undefined, formData);

    expect(mocks.loginRequest).toHaveBeenCalledWith({
      email: "osama@example.com",
      password: "Str0ng-Passw0rd!",
      device_name: "web",
    });
    expect(mocks.cookieSet).toHaveBeenCalledWith(
      AUTH_TOKEN_COOKIE,
      TOKEN,
      expect.objectContaining({
        httpOnly: true,
        sameSite: "lax",
        maxAge: expect.any(Number),
      }),
    );
    expect(result.success).toBe(true);
    expect(result.message).toBe("تم تسجيل الدخول");
  });

  it("maps login validation errors from the API", async () => {
    mocks.loginRequest.mockRejectedValue(
      new ApiClientError({
        status: 422,
        message: "Validation failed",
        details: { errors: { email: ["البريد الإلكتروني مطلوب"] } },
      }),
    );

    const formData = new FormData();
    formData.set("email", "osama@example.com");
    formData.set("password", "Str0ng-Passw0rd!");

    const result = await loginAction(undefined, formData);

    expect(result.success).toBe(false);
    expect(result.errors?.email).toEqual(["البريد الإلكتروني مطلوب"]);
  });

  it("maps the registration form fields to the register API payload", async () => {
    mocks.registerRequest.mockResolvedValue({
      success: true,
      message: "تم إنشاء الحساب",
      data: { token: TOKEN },
    });

    const formData = new FormData();
    formData.set("name", "Osama");
    formData.set("email", "osama@example.com");
    formData.set("password", "Str0ng-Passw0rd!");
    formData.set("password_confirmation", "Str0ng-Passw0rd!");
    formData.set("device_name", "web");

    const result = await registerAction(undefined, formData);

    expect(mocks.registerRequest).toHaveBeenCalledWith({
      name: "Osama",
      email: "osama@example.com",
      password: "Str0ng-Passw0rd!",
      password_confirmation: "Str0ng-Passw0rd!",
      device_name: "web",
    });
    expect(result.success).toBe(true);
    expect(mocks.cookieSet).toHaveBeenCalledWith(
      AUTH_TOKEN_COOKIE,
      TOKEN,
      expect.any(Object),
    );
  });

  it("loads the profile using the stored bearer token", async () => {
    const user = { id: 1, name: "Osama", email: "osama@example.com" };
    mocks.cookieGet.mockReturnValue({ value: TOKEN });
    mocks.getAuthProfile.mockResolvedValue({
      success: true,
      data: { user },
    });

    const result = await getCurrentUserAction();

    expect(mocks.getAuthProfile).toHaveBeenCalledWith({
      headers: { Authorization: `Bearer ${TOKEN}` },
    });
    expect(result.success).toBe(true);
    expect(result.user).toEqual(user);
  });

  it("calls /auth/logout with the bearer token and clears the cookie", async () => {
    mocks.cookieGet.mockReturnValue({ value: TOKEN });
    mocks.logoutRequest.mockResolvedValue({
      success: true,
      message: "تم تسجيل الخروج",
    });

    const result = await logoutAction();

    expect(mocks.logoutRequest).toHaveBeenCalledWith({
      headers: { Authorization: `Bearer ${TOKEN}` },
    });
    expect(mocks.cookieDelete).toHaveBeenCalledWith(AUTH_TOKEN_COOKIE);
    expect(result).toEqual({
      success: true,
      message: "تم تسجيل الخروج",
    });
  });

  it("refreshes the session and stores the rotated token", async () => {
    const rotatedToken = "1|rotated-token-abc123456789";
    mocks.cookieGet.mockReturnValue({ value: TOKEN });
    mocks.refreshRequest.mockResolvedValue({
      success: true,
      data: { token: rotatedToken },
    });

    const result = await refreshSessionAction();

    expect(mocks.refreshRequest).toHaveBeenCalledWith({
      headers: { Authorization: `Bearer ${TOKEN}` },
    });
    expect(mocks.cookieSet).toHaveBeenCalledWith(
      AUTH_TOKEN_COOKIE,
      rotatedToken,
      expect.objectContaining({ httpOnly: true }),
    );
    expect(result.success).toBe(true);
  });

  it("sends the forgot-password payload with device_name", async () => {
    mocks.forgotPasswordRequest.mockResolvedValue({
      success: true,
      message: "تم إرسال الرمز",
    });

    const formData = new FormData();
    formData.set("email", "osama@example.com");
    const result = await forgotPasswordAction(undefined, formData);

    expect(mocks.forgotPasswordRequest).toHaveBeenCalledWith({
      email: "osama@example.com",
      device_name: "web",
    });
    expect(result.success).toBe(true);
  });

  it("sends the reset-password payload with token and confirmation", async () => {
    mocks.resetPasswordRequest.mockResolvedValue({
      success: true,
      message: "تم تحديث كلمة المرور",
    });

    const formData = new FormData();
    formData.set("token", "reset-token");
    formData.set("email", "osama@example.com");
    formData.set("password", "NewPassword123");
    formData.set("password_confirmation", "NewPassword123");
    const result = await resetPasswordAction(undefined, formData);

    expect(mocks.resetPasswordRequest).toHaveBeenCalledWith({
      token: "reset-token",
      email: "osama@example.com",
      password: "NewPassword123",
      password_confirmation: "NewPassword123",
      device_name: "web",
    });
    expect(result.success).toBe(true);
  });

  it("changes the password with the bearer token and exact payload", async () => {
    mocks.cookieGet.mockReturnValue({ value: TOKEN });
    mocks.changePasswordRequest.mockResolvedValue({
      success: true,
      message: "تم تغيير كلمة المرور",
    });

    const formData = new FormData();
    formData.set("current_password", "Str0ng-Passw0rd!");
    formData.set("password", "New-Str0ng-Passw0rd!");
    formData.set("password_confirmation", "New-Str0ng-Passw0rd!");

    const result = await changePasswordAction(undefined, formData);

    expect(mocks.changePasswordRequest).toHaveBeenCalledWith(
      {
        current_password: "Str0ng-Passw0rd!",
        password: "New-Str0ng-Passw0rd!",
        password_confirmation: "New-Str0ng-Passw0rd!",
      },
      { headers: { Authorization: `Bearer ${TOKEN}` } },
    );
    expect(result).toEqual({
      success: true,
      message: "تم تغيير كلمة المرور",
    });
  });
});
