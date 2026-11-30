import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const mocks = vi.hoisted(() => ({
  registerAction: vi.fn(),
  loginAction: vi.fn(),
  toastSuccess: vi.fn(),
  toastError: vi.fn(),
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
    info: vi.fn(),
  },
}));

vi.mock("@/features/auth/actions", () => ({
  registerAction: mocks.registerAction,
  loginAction: mocks.loginAction,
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
  mocks.toastSuccess.mockReset();
  mocks.toastError.mockReset();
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
  it("renders the email step and survives a simulated submit", async () => {
    const user = userEvent.setup();
    render(<ForgotPasswordForm />);

    expect(
      screen.getByRole("heading", { level: 1, name: /نسيت كلمة المرور/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /العودة إلى تسجيل الدخول/ })).toHaveAttribute(
      "href",
      "/login",
    );

    const email = screen.getByLabelText("البريد الإلكتروني المسجل");
    expect(email).toHaveAttribute("type", "email");
    await user.type(email, "user@example.com");
    await user.click(screen.getByRole("button", { name: /إرسال رمز التحقق/ }));

    // UI-only: no navigation or crash when submitted.
    expect(
      screen.getByRole("heading", { level: 1, name: /نسيت كلمة المرور/ }),
    ).toBeInTheDocument();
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

    await user.type(password, "NewPassword123");
    await user.type(confirm, "NewPassword123");
    await user.click(screen.getByRole("button", { name: /تحديث كلمة المرور/ }));

    expect(
      screen.getByRole("heading", { level: 1, name: /إعادة تعيين كلمة المرور/ }),
    ).toBeInTheDocument();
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
    expect(formData.get("username")).toBe("ahmed");
    expect(formData.get("email")).toBe("ahmed@example.com");
    expect(formData.get("password")).toBe("Password123");
    expect(formData.get("confirmPassword")).toBe("Password123");
    expect(formData.has("phone")).toBe(false);
    expect(formData.has("tenant")).toBe(false);
    expect(mocks.toastSuccess).toHaveBeenCalledWith("تم");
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
