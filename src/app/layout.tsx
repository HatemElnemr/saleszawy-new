import type { Metadata } from "next";
import { Suspense } from "react";
import { Cairo, Outfit } from "next/font/google";
import { Toaster } from "sonner";
import { SITE_URL } from "@/config/site";
import { LayoutSkeleton } from "@/components/shared/LayoutSkeleton";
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
  metadataBase: new URL(SITE_URL),
  title: "سيلزواي Saleszawy - نظام تشغيل المبيعات الأذكى للشركات",
  description:
    "منصة متكاملة لإدارة المحادثات والعملاء والصفقات بالذكاء الاصطناعي للشركات والفرق.",
  applicationName: "Saleszawy",
  openGraph: {
    type: "website",
    siteName: "Saleszawy",
    locale: "ar_EG",
    title: "سيلزواي Saleszawy - نظام تشغيل المبيعات الأذكى للشركات",
    description:
      "منصة متكاملة لإدارة المحادثات والعملاء والصفقات بالذكاء الاصطناعي للشركات والفرق.",
  },
  twitter: {
    card: "summary_large_image",
    title: "سيلزواي Saleszawy - نظام تشغيل المبيعات الأذكى للشركات",
    description:
      "منصة متكاملة لإدارة المحادثات والعملاء والصفقات بالذكاء الاصطناعي للشركات والفرق.",
  },
  robots: {
    index: true,
    follow: true,
  },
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
        <Suspense fallback={<LayoutSkeleton />}>
          {children}
        </Suspense>
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}