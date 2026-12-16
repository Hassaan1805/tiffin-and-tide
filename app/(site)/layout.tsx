import type { ReactNode } from "react";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { StickyActionBar } from "@/components/layout/sticky-action-bar";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { ui } from "@/lib/ui";

/* Pages are static, rebuilt in the background every 6 hours so past events drop off by themselves. */
export const revalidate = 21600;

/** Every page except the QR menu (/m) gets the full site chrome. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">
        {ui.nav.skipToContent}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <StickyActionBar />
      <WhatsAppFab />
    </>
  );
}
