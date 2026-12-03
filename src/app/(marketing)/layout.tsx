import { MarketingProviders } from "@/features/landing/components/MarketingProviders.client";
import { Nav } from "@/features/landing/components/Nav.client";
import { LandingFooter } from "@/features/landing/components/LandingFooter";
import { WhatsAppFab } from "@/features/landing/components/WhatsAppFab.client";
import { getCurrentUser } from "@/features/auth/session";

export default async function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  return (
    <MarketingProviders>
      <Nav user={user} />
      <div id="main-content" tabIndex={-1}>
        {children}
      </div>
      <LandingFooter />
      <WhatsAppFab />
    </MarketingProviders>
  );
}
