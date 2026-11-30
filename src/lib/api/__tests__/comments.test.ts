import { describe, expect, it } from "vitest";

import { normalizeComments } from "../comments";

describe("normalizeComments", () => {
  it("reads comments from a paginated envelope", () => {
    const comments = normalizeComments({
      comments: [
        {
          id: 1,
          body: "أول تعليق",
          user: { name: "Osama", avatar: "/storage/avatar.png" },
          created_at: "2026-01-01T00:00:00Z",
        },
      ],
      meta: { current_page: 1 },
    });

    expect(comments).toHaveLength(1);
    expect(comments[0]).toMatchObject({
      id: 1,
      name: "Osama",
      body: "أول تعليق",
    });
  });

  it("accepts a bare array and skips malformed items", () => {
    const comments = normalizeComments([
      { id: 2, name: "Sara", content: "محتوى التعليق" },
      { id: 3, name: "No body" },
      null,
    ]);

    expect(comments).toEqual([
      { id: 2, name: "Sara", body: "محتوى التعليق" },
    ]);
  });
});
