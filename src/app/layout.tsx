import { Metadata } from "next";
import { Cairo, Outfit } from "next/font/google";
import { Toaster } from "sonner";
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
  title: "سيلزواي Saleszawy - نظام إدارة المبيعات وأتمتة الواتساب",
  description:
    "المنظومة الأقوى لإدارة المبيعات، محادثات الواتساب، والذكاء الاصطناعي.",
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
    >
      <body className="bg-background text-foreground font-sans antialiased selection:bg-primary-soft selection:text-primary-deep">
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
