import { Nav } from "@/features/landing/components/Nav.client";
import { LandingFooter } from "@/features/landing/components/LandingFooter";
import { WhatsAppFab } from "@/features/landing/components/WhatsAppFab.client";

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Nav />
      {children}
      
      <LandingFooter />
      <WhatsAppFab />
    </>
  );
}
