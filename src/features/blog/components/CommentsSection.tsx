"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  LuMessageCircle,
  LuSend,
  LuShieldCheck,
  LuThumbsUp,
  LuReply,
} from "react-icons/lu";
import { getPostComments, type CommentDto } from "@/lib/api";
import { createCommentAction } from "../actions";

export interface CommentsSectionProps {
  /** Numeric/string post id used by `/posts/{post}/comments`. */
  postId: string | number;
  /** Kept on the section for analytics/debugging and deep-link styling. */
  postSlug?: string;
  canComment?: boolean;
}

function commentInitial(name: string): string {
  return name.trim().charAt(0).toUpperCase() || "م";
}

function formatDate(value?: string): string {
  if (!value) {
    return "";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function CommentsSection({
  postId,
  postSlug,
  canComment = true,
}: CommentsSectionProps) {
  const [comments, setComments] = useState<CommentDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [formMessage, setFormMessage] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    getPostComments(postId, { signal: controller.signal })
      .then((items) => {
        if (!controller.signal.aborted) {
          setComments(items);
          setLoadError(null);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setLoadError("تعذر تحميل التعليقات. يُرجى تحديث الصفحة لاحقاً.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [postId]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormMessage(null);

    if (!body.trim()) {
      setFormMessage("يرجى كتابة التعليق قبل الإرسال.");
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.set("body", body);
      const result = await createCommentAction(postId, formData);

      if (result.success && result.comment) {
        setComments((current) => [result.comment as CommentDto, ...current]);
        setBody("");
        setFormMessage(result.message ?? "تم نشر تعليقك بنجاح.");
        return;
      }

      setFormMessage(result.message ?? "تعذر نشر التعليق. يُرجى المحاولة لاحقاً.");
    } catch {
      setFormMessage("تعذر نشر التعليق. يُرجى المحاولة لاحقاً.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="comments"
      data-post-slug={postSlug}
      data-post-id={String(postId)}
      className="mt-14 border-t border-border pt-10"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2.5 text-xl font-black text-heading">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <LuMessageCircle />
          </span>
          التعليقات
          <span className="rounded-full border border-primary/20 bg-primary-tint px-2.5 py-0.5 text-xs font-black text-primary">
            {comments.length}
          </span>
        </h2>
        <span className="text-xs font-bold text-muted-foreground">
          شاركنا رأيك في المقال
        </span>
      </div>

      {loading ? (
        <div className="space-y-3.5" aria-busy="true">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className="h-24 animate-pulse rounded-2xl border border-border bg-card/60"
            />
          ))}
        </div>
      ) : loadError ? (
        <p role="alert" className="rounded-2xl border border-destructive/30 bg-destructive-soft p-5 text-sm text-destructive">
          {loadError}
        </p>
      ) : comments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card/60 p-8 text-center text-sm text-muted-foreground">
          لا توجد تعليقات بعد. كن أول من يشارك رأيه.
        </div>
      ) : (
        <ul className="space-y-3.5">
          {comments.map((comment) => (
            <li
              key={comment.id}
              className="rounded-2xl border border-border bg-card p-4 shadow-card sm:p-5"
            >
              <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-sm font-black text-primary-foreground shadow-glow-primary">
                  {commentInitial(comment.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="text-sm font-black text-heading">
                      {comment.name}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {formatDate(comment.created_at)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-7 text-muted-foreground">
                    {comment.body}
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-[11px] font-bold text-muted-foreground">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
                    >
                      <LuThumbsUp className="text-xs" /> إعجاب
                    </button>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
                    >
                      <LuReply className="text-xs" /> رد
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-8 rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
        <h3 className="text-base font-black text-heading">أضف تعليقاً</h3>

        {canComment ? (
          <>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              تعليقك سيظهر مباشرة بعد نشره.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="comment-body"
                  className="block text-xs font-bold text-heading"
                >
                  التعليق
                </label>
                <textarea
                  id="comment-body"
                  name="body"
                  rows={5}
                  value={body}
                  onChange={(event) => {
                    setBody(event.target.value);
                    setFormMessage(null);
                  }}
                  placeholder="اكتب تعليقك هنا..."
                  className="flex w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <LuShieldCheck className="text-teal" /> التعليقات مرتبطة بحسابك.
                </span>
                <Button
                  type="submit"
                  variant="brand"
                  size="lg"
                  disabled={submitting}
                  className="h-11 px-6 text-xs font-black"
                >
                  {submitting ? "جاري النشر..." : "إرسال التعليق"} <LuSend />
                </Button>
              </div>

              {formMessage && (
                <p
                  role="status"
                  className="text-xs font-bold text-muted-foreground"
                >
                  {formMessage}
                </p>
              )}
            </form>
          </>
        ) : (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            يجب{" "}
            <Link href="/login" className="font-bold text-primary hover:underline">
              تسجيل الدخول
            </Link>{" "}
            أولاً لإضافة تعليق.
          </p>
        )}
      </div>
    </section>
  );
}
