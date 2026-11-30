import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CommentsSection } from "../CommentsSection";

describe("CommentsSection", () => {
  it("renders the preview comments and the empty form shell", async () => {
    const user = userEvent.setup();
    render(<CommentsSection postSlug="test-post" />);

    expect(
      screen.getByRole("heading", { level: 2, name: /التعليقات/ }),
    ).toBeInTheDocument();
    expect(screen.getByText("أحمد الشريف")).toBeInTheDocument();
    expect(screen.getByText("سارة محمود")).toBeInTheDocument();
    expect(screen.getByText("محمد فؤاد")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();

    const section = document.getElementById("comments");
    expect(section).toHaveAttribute("data-post-slug", "test-post");

    expect(screen.getByLabelText("الاسم")).toHaveAttribute("name", "name");
    expect(screen.getByLabelText("البريد الإلكتروني")).toHaveAttribute(
      "type",
      "email",
    );
    expect(screen.getByLabelText("التعليق").tagName).toBe("TEXTAREA");
    expect(screen.getByRole("button", { name: /إرسال التعليق/ })).toHaveAttribute(
      "type",
      "button",
    );

    // UI-only: clicking the placeholder button must not break the page.
    await user.click(screen.getByRole("button", { name: /إرسال التعليق/ }));
    expect(
      screen.getByRole("heading", { level: 3, name: "أضف تعليقاً" }),
    ).toBeInTheDocument();
  });
});
