import { describe, expect, it } from "vitest";

import {
  extractAuthErrors,
  extractAuthMessage,
  extractAuthToken,
  extractAuthUser,
  isAuthSuccess,
} from "../auth";

const TOKEN = "1|plain-token-abc123456789";

describe("auth response helpers", () => {
  it("extracts a token from nested data", () => {
    expect(extractAuthToken({ success: true, data: { token: TOKEN } })).toBe(
      TOKEN,
    );
    expect(
      extractAuthToken({ success: true, data: { access_token: TOKEN } }),
    ).toBe(TOKEN);
    expect(extractAuthToken({ success: true, data: TOKEN })).toBe(TOKEN);
  });

  it("ignores ordinary strings when looking for a token", () => {
    expect(
      extractAuthToken({ success: true, message: "تم تسجيل الدخول بنجاح" }),
    ).toBeUndefined();
  });

  it("extracts the user from data.user or the top level", () => {
    const user = { id: 1, name: "Osama", email: "osama@example.com" };

    expect(extractAuthUser({ success: true, data: { user } })).toEqual(user);
    expect(extractAuthUser({ success: true, user })).toEqual(user);
    expect(extractAuthUser({ success: true, data: { token: TOKEN } })).toBeUndefined();
  });

  it("extracts the response message", () => {
    expect(
      extractAuthMessage({ success: true, message: "تم تسجيل الدخول" }),
    ).toBe("تم تسجيل الدخول");
    expect(
      extractAuthMessage({ success: true, data: { message: "مرحباً" } }),
    ).toBe("مرحباً");
  });

  it("normalizes validation errors from an envelope or error details", () => {
    expect(
      extractAuthErrors({
        success: false,
        errors: {
          email: ["البريد الإلكتروني مطلوب"],
          password_confirmation: ["تأكيد كلمة المرور مطلوب"],
        },
      }),
    ).toEqual({
      email: ["البريد الإلكتروني مطلوب"],
      password_confirmation: ["تأكيد كلمة المرور مطلوب"],
    });

    expect(
      extractAuthErrors({
        details: { errors: { email: "البريد الإلكتروني غير صالح" } },
      }),
    ).toEqual({ email: ["البريد الإلكتروني غير صالح"] });
  });

  it("treats explicit success, tokens, users, and messages as success", () => {
    expect(isAuthSuccess({ success: true })).toBe(true);
    expect(isAuthSuccess({ data: { token: TOKEN } })).toBe(true);
    expect(isAuthSuccess({ data: { user: { id: 1 } } })).toBe(true);
    expect(isAuthSuccess({ message: "تم تسجيل الخروج" })).toBe(true);
    expect(isAuthSuccess({ success: false, message: "فشل" })).toBe(false);
    expect(isAuthSuccess({ errors: { email: ["مطلوب"] } })).toBe(false);
  });
});
