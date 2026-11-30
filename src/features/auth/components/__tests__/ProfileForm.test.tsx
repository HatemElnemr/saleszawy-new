import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const mocks = vi.hoisted(() => ({
  changePasswordAction: vi.fn(),
  toastSuccess: vi.fn(),
  toastError: vi.fn(),
}));

vi.mock("sonner", () => ({
  toast: {
    success: mocks.toastSuccess,
    error: mocks.toastError,
  },
}));

vi.mock("@/features/auth/actions", () => ({
  changePasswordAction: mocks.changePasswordAction,
}));

import { ProfileForm } from "../ProfileForm.client";

const user = {
  id: 1,
  name: "Osama",
  email: "osama@example.com",
};

describe("ProfileForm", () => {
  beforeEach(() => {
    mocks.changePasswordAction.mockReset();
    mocks.changePasswordAction.mockResolvedValue({
      success: true,
      message: "تم تغيير كلمة المرور",
    });
    mocks.toastSuccess.mockReset();
    mocks.toastError.mockReset();
  });

  it("shows account data read-only", () => {
    render(<ProfileForm user={user} />);

    expect(screen.getByText("Osama")).toBeInTheDocument();
    expect(screen.getByText("osama@example.com")).toBeInTheDocument();
    expect(screen.queryByLabelText("الاسم / اسم المستخدم")).toBeNull();
    expect(screen.queryByLabelText("البريد الإلكتروني")).toBeNull();
    expect(screen.queryByLabelText("رابط الصورة الشخصية")).toBeNull();
  });

  it("submits only the change-password payload", async () => {
    const testUser = userEvent.setup();
    render(<ProfileForm user={user} />);

    await testUser.type(
      screen.getByLabelText("كلمة المرور الحالية"),
      "Str0ng-Passw0rd!",
    );
    await testUser.type(
      screen.getByLabelText("كلمة المرور الجديدة"),
      "New-Str0ng-Passw0rd!",
    );
    await testUser.type(
      screen.getByLabelText("تأكيد كلمة المرور الجديدة"),
      "New-Str0ng-Passw0rd!",
    );
    await testUser.click(
      screen.getByRole("button", { name: /تغيير كلمة المرور/ }),
    );

    await waitFor(() =>
      expect(mocks.changePasswordAction).toHaveBeenCalledTimes(1),
    );
    const formData = mocks.changePasswordAction.mock.calls[0][1] as FormData;
    expect(formData.get("current_password")).toBe("Str0ng-Passw0rd!");
    expect(formData.get("password")).toBe("New-Str0ng-Passw0rd!");
    expect(formData.get("password_confirmation")).toBe("New-Str0ng-Passw0rd!");
    expect(Array.from(formData.keys())).toEqual([
      "current_password",
      "password",
      "password_confirmation",
    ]);
    expect(mocks.toastSuccess).toHaveBeenCalledWith("تم تغيير كلمة المرور");
  });

  it("blocks mismatched new passwords with a Zod error", async () => {
    const testUser = userEvent.setup();
    render(<ProfileForm user={user} />);

    await testUser.type(
      screen.getByLabelText("كلمة المرور الحالية"),
      "Str0ng-Passw0rd!",
    );
    await testUser.type(
      screen.getByLabelText("كلمة المرور الجديدة"),
      "New-Str0ng-Passw0rd!",
    );
    await testUser.type(
      screen.getByLabelText("تأكيد كلمة المرور الجديدة"),
      "Different-Str0ng-Passw0rd!",
    );
    await testUser.click(
      screen.getByRole("button", { name: /تغيير كلمة المرور/ }),
    );

    expect(
      await screen.findByText("كلمة المرور وتأكيدها غير متطابقين."),
    ).toBeInTheDocument();
    expect(mocks.changePasswordAction).not.toHaveBeenCalled();
    expect(mocks.toastError).toHaveBeenCalledWith(
      "كلمة المرور وتأكيدها غير متطابقين.",
    );
  });
});
