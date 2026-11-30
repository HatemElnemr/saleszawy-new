import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const mocks = vi.hoisted(() => ({
  registerAction: vi.fn(),
  loginAction: vi.fn(),
  forgotPasswordAction: vi.fn(),
  resetPasswordAction: vi.fn(),
  toastSuccess: vi.fn(),
  toastError: vi.fn(),
  toastInfo: vi.fn(),
  replace: vi.fn(),
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    className,
  }: {
    href: string;
    children: ReactNode;
    className?: string;
  }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

vi.mock("sonner", () => ({
  toast: {
    success: mocks.toastSuccess,
    error: mocks.toastError,
    info: mocks.toastInfo,
  },
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: mocks.replace }),
}));

vi.mock("@/features/auth/actions", () => ({
  registerAction: mocks.registerAction,
  loginAction: mocks.loginAction,
  forgotPasswordAction: mocks.forgotPasswordAction,
  resetPasswordAction: mocks.resetPasswordAction,
}));

import { AuthFormCard } from "../AuthFormCard";
import { LoginForm } from "../LoginForm.client";
import { ForgotPasswordForm } from "../ForgotPasswordForm.client";
import { VerifyOtpForm } from "../VerifyOtpForm.client";
import { ResetPasswordForm } from "../ResetPasswordForm.client";
import { RegisterForm } from "../RegisterForm.client";

beforeEach(() => {
  mocks.registerAction.mockReset();
  mocks.registerAction.mockResolvedValue({ success: true, message: "تم" });
  mocks.loginAction.mockReset();
  mocks.loginAction.mockResolvedValue({ success: true, message: "تم" });
  mocks.forgotPasswordAction.mockReset();
  mocks.forgotPasswordAction.mockResolvedValue({ success: true, message: "تم" });
  mocks.resetPasswordAction.mockReset();
  mocks.resetPasswordAction.mockResolvedValue({ success: true, message: "تم" });
  mocks.toastSuccess.mockReset();
  mocks.toastError.mockReset();
  mocks.toastInfo.mockReset();
  mocks.replace.mockReset();
});

describe("AuthFormCard", () => {
  it("renders its content and highlights the active flow step", () => {
    render(
      <AuthFormCard
        eyebrow="استعادة الحساب"
        title="هل نسيت كلمة المرور؟"
        description="سنرسل رمز تحقق إلى بريدك."
        activeStep={2}
        footer={<span>رجوع لتسجيل الدخول</span>}
      >
        <button type="button">متابعة</button>
      </AuthFormCard>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "هل نسيت كلمة المرور؟" }),
    ).toBeInTheDocument();
    expect(screen.getByText("استعادة الحساب")).toBeInTheDocument();
    expect(screen.getByText("سنرسل رمز تحقق إلى بريدك.")).toBeInTheDocument();
    expect(screen.getByText("رجوع لتسجيل الدخول")).toBeInTheDocument();

    const activeStep = screen.getByText("التحقق").closest("li");
    expect(activeStep?.className).toContain("bg-primary");
    const upcomingStep = screen.getByText("كلمة المرور").closest("li");
    expect(upcomingStep?.className).toContain("bg-muted");

    expect(screen.getByRole("button", { name: "متابعة" })).toBeInTheDocument();
  });
});

describe("ForgotPasswordForm", () => {
  it("submits the email to the forgot-password endpoint", async () => {
    const user = userEvent.setup();
    render(<ForgotPasswordForm />);

    expect(
      screen.getByRole("heading", { level: 1, name: /نسيت كلمة المرور/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /العودة إلى تسجيل الدخول/ })).toHaveAttribute(
      "href",
      "/login",
    );

    await user.type(
      screen.getByLabelText("البريد الإلكتروني المسجل"),
      "user@example.com",
    );
    await user.click(screen.getByRole("button", { name: /إرسال رمز التحقق/ }));

    await waitFor(() =>
      expect(mocks.forgotPasswordAction).toHaveBeenCalledTimes(1),
    );
    const formData = mocks.forgotPasswordAction.mock.calls[0][1] as FormData;
    expect(formData.get("email")).toBe("user@example.com");
    expect(mocks.toastSuccess).toHaveBeenCalledWith("تم");
  });

  it("shows a Zod validation error for an empty email", async () => {
    const user = userEvent.setup();
    render(<ForgotPasswordForm />);

    await user.click(screen.getByRole("button", { name: /إرسال رمز التحقق/ }));

    expect(
      await screen.findByText("يرجى إدخال البريد الإلكتروني المسجل."),
    ).toBeInTheDocument();
    expect(mocks.toastError).toHaveBeenCalledWith(
      "يرجى إدخال البريد الإلكتروني المسجل.",
    );
    expect(mocks.forgotPasswordAction).not.toHaveBeenCalled();
  });
});

describe("VerifyOtpForm", () => {
  it("renders six numeric inputs and accepts a typed code", async () => {
    const user = userEvent.setup();
    render(<VerifyOtpForm />);

    const otpInputs = screen.getAllByRole("textbox", { name: /من رمز التحقق/ });
    expect(otpInputs).toHaveLength(6);
    otpInputs.forEach((input) => {
      expect(input).toHaveAttribute("maxlength", "1");
      expect(input).toHaveAttribute("inputmode", "numeric");
    });

    await user.type(otpInputs[0], "7");
    expect(otpInputs[0]).toHaveValue("7");

    expect(screen.getByRole("button", { name: /إعادة الإرسال/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /المتابعة إلى إعادة تعيين كلمة المرور/ })).toHaveAttribute(
      "href",
      "/reset-password",
    );
  });
});

describe("ResetPasswordForm", () => {
  it("toggles password visibility for both fields independently", async () => {
    const user = userEvent.setup();
    render(<ResetPasswordForm />);

    const password = screen.getByLabelText("كلمة المرور الجديدة");
    const confirm = screen.getByLabelText("تأكيد كلمة المرور الجديدة");
    expect(password).toHaveAttribute("type", "password");
    expect(confirm).toHaveAttribute("type", "password");

    const showButtons = screen.getAllByRole("button", { name: "إظهار كلمة المرور" });
    await user.click(showButtons[0]);
    expect(password).toHaveAttribute("type", "text");
    expect(confirm).toHaveAttribute("type", "password");

    await user.click(screen.getAllByRole("button", { name: "إظهار كلمة المرور" })[0]);
    expect(confirm).toHaveAttribute("type", "text");

    await user.type(screen.getByLabelText("البريد الإلكتروني المسجل"), "user@example.com");
    await user.type(screen.getByLabelText("رمز التحقق"), "reset-token");
    await user.type(password, "NewPassword123");
    await user.type(confirm, "NewPassword123");
    await user.click(screen.getByRole("button", { name: /تحديث كلمة المرور/ }));

    await waitFor(() =>
      expect(mocks.resetPasswordAction).toHaveBeenCalledTimes(1),
    );
    const formData = mocks.resetPasswordAction.mock.calls[0][1] as FormData;
    expect(formData.get("token")).toBe("reset-token");
    expect(formData.get("email")).toBe("user@example.com");
    expect(formData.get("password")).toBe("NewPassword123");
    expect(formData.get("password_confirmation")).toBe("NewPassword123");
    expect(mocks.toastSuccess).toHaveBeenCalledWith("تم");
  });

  it("shows a Zod error when the new passwords do not match", async () => {
    const user = userEvent.setup();
    render(<ResetPasswordForm />);

    await user.type(screen.getByLabelText("البريد الإلكتروني المسجل"), "user@example.com");
    await user.type(screen.getByLabelText("رمز التحقق"), "reset-token");
    await user.type(screen.getByLabelText("كلمة المرور الجديدة"), "Password123");
    await user.type(screen.getByLabelText("تأكيد كلمة المرور الجديدة"), "Different123");
    await user.click(screen.getByRole("button", { name: /تحديث كلمة المرور/ }));

    expect(
      await screen.findByText("كلمة المرور وتأكيدها غير متطابقين."),
    ).toBeInTheDocument();
    expect(mocks.toastError).toHaveBeenCalledWith(
      "كلمة المرور وتأكيدها غير متطابقين.",
    );
    expect(mocks.resetPasswordAction).not.toHaveBeenCalled();
  });
});

describe("LoginForm", () => {
  it("puts the register prompt inside the card instead of the header", () => {
    render(<LoginForm />);

    expect(screen.getByText(/ليس لديك حساب شركة/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "إنشاء حساب جديد" })).toHaveAttribute(
      "href",
      "/register",
    );
  });

  it("submits the API-aligned login payload with device_name", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(
      screen.getByPlaceholderText("name@company.com"),
      "osama@example.com",
    );
    await user.type(
      screen.getByPlaceholderText("••••••••••••"),
      "Str0ng-Passw0rd!",
    );
    await user.click(
      screen.getByRole("button", { name: /تسجيل الدخول للنظام/ }),
    );

    await waitFor(() => expect(mocks.loginAction).toHaveBeenCalledTimes(1));
    const formData = mocks.loginAction.mock.calls[0][1] as FormData;
    expect(formData.get("email")).toBe("osama@example.com");
    expect(formData.get("password")).toBe("Str0ng-Passw0rd!");
    expect(formData.get("device_name")).toBe("web");
    expect(mocks.toastSuccess).toHaveBeenCalledWith("تم");
    expect(mocks.replace).toHaveBeenCalledWith("/");
  });
});

describe("RegisterForm", () => {
  it("asks only for the four simplified fields and submits them", async () => {
    const user = userEvent.setup();
    render(<RegisterForm />);

    expect(screen.getByLabelText("اسم المستخدم")).toBeInTheDocument();
    expect(screen.getByLabelText("البريد الإلكتروني")).toBeInTheDocument();
    expect(screen.getByLabelText("كلمة المرور")).toBeInTheDocument();
    expect(screen.getByLabelText("تأكيد كلمة المرور")).toBeInTheDocument();
    expect(screen.queryByText(/رقم هاتف/)).not.toBeInTheDocument();
    expect(screen.queryByText(/كود التحقق/)).not.toBeInTheDocument();
    expect(screen.getByText(/لديك حساب بالفعل/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "تسجيل الدخول" })).toHaveAttribute(
      "href",
      "/login",
    );

    await user.type(screen.getByLabelText("اسم المستخدم"), "ahmed");
    await user.type(screen.getByLabelText("البريد الإلكتروني"), "ahmed@example.com");
    await user.type(screen.getByLabelText("كلمة المرور"), "Password123");
    await user.type(screen.getByLabelText("تأكيد كلمة المرور"), "Password123");
    await user.click(screen.getByRole("button", { name: /إنشاء الحساب/ }));

    await waitFor(() => expect(mocks.registerAction).toHaveBeenCalledTimes(1));
    const formData = mocks.registerAction.mock.calls[0][1] as FormData;
    expect(formData.get("name")).toBe("ahmed");
    expect(formData.get("email")).toBe("ahmed@example.com");
    expect(formData.get("password")).toBe("Password123");
    expect(formData.get("password_confirmation")).toBe("Password123");
    expect(formData.get("device_name")).toBe("web");
    expect(formData.has("username")).toBe(false);
    expect(formData.has("confirmPassword")).toBe(false);
    expect(formData.has("phone")).toBe(false);
    expect(formData.has("tenant")).toBe(false);
    expect(mocks.toastSuccess).toHaveBeenCalledWith("تم", {
      position: "bottom-right",
    });
    expect(mocks.replace).toHaveBeenCalledWith("/");
  });

  it("blocks submission and shows Zod errors for invalid fields", async () => {
    const user = userEvent.setup();
    render(<RegisterForm />);

    await user.click(screen.getByRole("button", { name: /إنشاء الحساب/ }));

    expect(
      await screen.findByText("يجب أن يتكون اسم المستخدم من 3 أحرف على الأقل."),
    ).toBeInTheDocument();
    expect(mocks.registerAction).not.toHaveBeenCalled();
    expect(mocks.toastError).toHaveBeenCalledWith(
      "يجب أن يتكون اسم المستخدم من 3 أحرف على الأقل.",
    );
    expect(mocks.replace).not.toHaveBeenCalled();
  });

  it("toggles both password fields", async () => {
    const user = userEvent.setup();
    render(<RegisterForm />);

    const password = screen.getByLabelText("كلمة المرور");
    const confirm = screen.getByLabelText("تأكيد كلمة المرور");

    await user.click(screen.getAllByRole("button", { name: "إظهار كلمة المرور" })[0]);
    expect(password).toHaveAttribute("type", "text");

    await user.click(screen.getAllByRole("button", { name: "إظهار كلمة المرور" })[0]);
    expect(confirm).toHaveAttribute("type", "text");
  });
});
