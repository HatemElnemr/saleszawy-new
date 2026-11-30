import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CommentsSection } from "../CommentsSection";

const mocks = vi.hoisted(() => ({
  getPostComments: vi.fn(),
  createCommentAction: vi.fn(),
}));

vi.mock("@/lib/api", () => ({
  getPostComments: mocks.getPostComments,
}));

vi.mock("@/features/blog/actions", () => ({
  createCommentAction: mocks.createCommentAction,
}));

describe("CommentsSection", () => {
  beforeEach(() => {
    mocks.getPostComments.mockReset();
    mocks.getPostComments.mockResolvedValue([
      {
        id: 1,
        name: "أحمد الشريف",
        body: "مقال عملي جداً.",
        created_at: "2026-01-01T00:00:00Z",
      },
    ]);
    mocks.createCommentAction.mockReset();
    mocks.createCommentAction.mockResolvedValue({
      success: true,
      message: "تم نشر تعليقك بنجاح.",
      comment: { id: 2, name: "Osama", body: "تعليق جديد" },
    });
  });

  it("loads comments for the post id and renders them", async () => {
    render(<CommentsSection postId={7} postSlug="test-post" />);

    expect(mocks.getPostComments).toHaveBeenCalledWith(
      7,
      expect.objectContaining({ signal: expect.anything() }),
    );

    expect(await screen.findByText("مقال عملي جداً.")).toBeInTheDocument();
    expect(screen.getByText("أحمد الشريف")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();

    const section = document.getElementById("comments");
    expect(section).toHaveAttribute("data-post-slug", "test-post");
    expect(section).toHaveAttribute("data-post-id", "7");
  });

  it("posts the comment body through the server action", async () => {
    const user = userEvent.setup();
    render(<CommentsSection postId={7} />);

    await user.type(screen.getByLabelText("التعليق"), "تعليق جديد");
    await user.click(screen.getByRole("button", { name: /إرسال التعليق/ }));

    await waitFor(() =>
      expect(mocks.createCommentAction).toHaveBeenCalledTimes(1),
    );
    const formData = mocks.createCommentAction.mock.calls[0][1] as FormData;
    expect(formData.get("body")).toBe("تعليق جديد");
    expect(await screen.findByText("تعليق جديد")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "تم نشر تعليقك بنجاح.",
    );
  });

  it("asks guests to log in before commenting", async () => {
    render(<CommentsSection postId={7} canComment={false} />);

    expect(
      await screen.findByText(/يجب/),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "تسجيل الدخول" })).toHaveAttribute(
      "href",
      "/login",
    );
    expect(
      screen.queryByRole("button", { name: /إرسال التعليق/ }),
    ).toBeNull();
  });
});
