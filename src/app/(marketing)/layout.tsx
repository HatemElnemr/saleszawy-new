import { Nav } from "@/components/landing/Nav";
import { FinalCta, Footer, WhatsAppFab } from "@/components/landing/Footer";

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Nav />
      {children}
      <FinalCta />
      <Footer />
      <WhatsAppFab />
    </>
  );
}
