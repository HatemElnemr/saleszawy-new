import type { ReactNode } from "react";
import DocsSidebar from "./DocsSidebar.client";

interface DocsPageShellProps {
  children: ReactNode;
}

export default function DocsPageShell({ children }: DocsPageShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <div className="relative container mx-auto flex max-w-360 flex-col pt-25 lg:flex-row" dir="rtl">
        <DocsSidebar />
        <main className="min-w-0 flex-1">
          <div className="px-4 py-6 sm:px-6 lg:px-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
