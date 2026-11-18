import type { Metadata } from "next";
import type { ReactNode } from "react";
import DocsPageShell from "@/features/docs/components/DocsPageShell";

export const metadata: Metadata = {
  title: {
    default: "التوثيق الرسمي | سيلزواي",
    template: "%s | توثيق سيلزواي",
  },
  description: "الدليل الرسمي لاستخدام وإدارة منصة سيلزواي.",
};

export default function DocsLayout({ children }: { children: ReactNode }) {
  return <DocsPageShell>{children}</DocsPageShell>;
}
