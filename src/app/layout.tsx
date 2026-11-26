import type { Metadata } from "next";
import { Suspense } from "react";
import { Cairo, Outfit } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { QueryProvider } from "@/components/providers/QueryProvider.client";
import { PageTransition } from "@/components/motion/PageTransition.client";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  weight: ["400", "600", "700", "800", "900"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-en",
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "سيلزواي Saleszawy - نظام إدارة المبيعات والعملاء الذكي",
  description:
    "منصة متكاملة لإدارة المحادثات والعملاء والصفقات بالذكاء الاصطناعي للشركات والفرق.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${outfit.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="bg-background text-foreground font-sans antialiased selection:bg-primary-soft selection:text-primary-deep">
        <MotionConfig reducedMotion="user">
          <QueryProvider>
            <Suspense fallback={<div className="page-transition" />}>
              <PageTransition>{children}</PageTransition>
            </Suspense>
            <Toaster position="top-center" richColors />
          </QueryProvider>
        </MotionConfig>
      </body>
    </html>
  );
}