import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";

const components: Components = {
  h1: ({ children }) => (
    <h2 className="text-2xl font-black text-heading sm:text-3xl">{children}</h2>
  ),
  h2: ({ children }) => (
    <h2 className="text-xl font-black text-heading sm:text-2xl">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-lg font-bold text-heading">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="text-sm leading-8 text-muted-foreground sm:text-base">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc space-y-2 ps-6 text-sm leading-7 text-muted-foreground sm:text-base">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal space-y-2 ps-6 text-sm leading-7 text-muted-foreground sm:text-base">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="ps-1">{children}</li>,
  a: ({ href, children }) => {
    if (!href) {
      return <span>{children}</span>;
    }

    if (href.startsWith("/") || href.startsWith("#")) {
      return (
        <Link href={href} className="font-bold text-primary hover:underline">
          {children}
        </Link>
      );
    }

    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="font-bold text-primary hover:underline"
      >
        {children}
      </a>
    );
  },
  blockquote: ({ children }) => (
    <blockquote className="border-s-4 border-primary/40 ps-4 text-muted-foreground">
      {children}
    </blockquote>
  ),
  pre: ({ children }) => (
    <pre className="overflow-x-auto rounded-2xl border bg-muted p-4 text-sm leading-7">
      {children}
    </pre>
  ),
  code: ({ children }) => (
    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.9em] text-primary">
      {children}
    </code>
  ),
  hr: () => <hr className="border-border" />,
};

export function DocsMarkdown({ content }: { content: string }) {
  return (
    <div className="space-y-5">
      <ReactMarkdown components={components}>{content}</ReactMarkdown>
    </div>
  );
}
