import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  LuMessageCircle,
  LuSend,
  LuShieldCheck,
  LuThumbsUp,
  LuReply,
} from "react-icons/lu";

/**
 * UI-only preview of the discussion under a blog post.
 * Wire the form and the comment list to the comments endpoint when it is ready.
 */
const previewComments = [
  {
    id: 1,
    name: "أحمد الشريف",
    initial: "أ",
    date: "منذ يومين",
    body: "مقال عملي جداً، خصوصاً قسم توزيع العملاء آلياً. نطبّق نفس الفكرة في فريق المبيعات عندنا.",
  },
  {
    id: 2,
    name: "سارة محمود",
    initial: "س",
    date: "منذ 4 أيام",
    body: "هل يمكن ربط هذا التوجه مع روبوت الواتساب مباشرة؟ أعتقد أنها نقطة مهمة لفريق خدمة العملاء.",
  },
  {
    id: 3,
    name: "محمد فؤاد",
    initial: "م",
    date: "منذ أسبوع",
    body: "شرح واضح ومفيد، شكراً على الأمثلة الواقعية. ننتظر المزيد من المقالات عن أتمتة المتابعة.",
  },
];

export interface CommentsSectionProps {
  postSlug: string;
}

export function CommentsSection({ postSlug }: CommentsSectionProps) {
  return (
    <section
      id="comments"
      data-post-slug={postSlug}
      className="mt-14 border-t border-border pt-10"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2.5 text-xl font-black text-heading">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <LuMessageCircle />
          </span>
          التعليقات
          <span className="rounded-full border border-primary/20 bg-primary-tint px-2.5 py-0.5 text-xs font-black text-primary">
            {previewComments.length}
          </span>
        </h2>
        <span className="text-xs font-bold text-muted-foreground">
          شاركنا رأيك في المقال
        </span>
      </div>

      <ul className="space-y-3.5">
        {previewComments.map((comment) => (
          <li
            key={comment.id}
            className="rounded-2xl border border-border bg-card p-4 shadow-card sm:p-5"
          >
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-sm font-black text-primary-foreground shadow-glow-primary">
                {comment.initial}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="text-sm font-black text-heading">
                    {comment.name}
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {comment.date}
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

      {/* Static form shell — submission will be connected to the API later. */}
      <div className="mt-8 rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
        <h3 className="text-base font-black text-heading">أضف تعليقاً</h3>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          نموذج التعليقات جاهز للربط، وسيتم تفعيل النشر فور توفّر واجهة التعليقات.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="comment-name"
              className="block text-xs font-bold text-heading"
            >
              الاسم
            </label>
            <Input
              id="comment-name"
              name="name"
              type="text"
              placeholder="اسمك"
              className="h-11 rounded-xl border-border bg-background text-heading"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="comment-email"
              className="block text-xs font-bold text-heading"
            >
              البريد الإلكتروني
            </label>
            <Input
              id="comment-email"
              name="email"
              type="email"
              dir="ltr"
              placeholder="name@company.com"
              className="h-11 rounded-xl border-border bg-background text-heading font-en"
            />
          </div>
        </div>

        <div className="mt-4 space-y-1.5">
          <label
            htmlFor="comment-body"
            className="block text-xs font-bold text-heading"
          >
            التعليق
          </label>
          <textarea
            id="comment-body"
            name="comment"
            rows={5}
            placeholder="اكتب تعليقك هنا..."
            className="flex w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <LuShieldCheck className="text-teal" /> لن يتم نشر بريدك الإلكتروني.
          </span>
          <Button
            type="button"
            variant="brand"
            size="lg"
            className="h-11 px-6 text-xs font-black"
          >
            إرسال التعليق <LuSend />
          </Button>
        </div>
      </div>
    </section>
  );
}
