import type { Metadata } from "next";

import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { telHref } from "@/lib/links";
import { ui } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-dvh flex-col">
      <Container size="wide" className="flex h-16 items-center lg:h-20">
        <Logo />
      </Container>
      <Container size="narrow" className="flex flex-1 flex-col justify-center py-16">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 text-display">
          This page went out for a <em>coffee</em>.
        </h1>
        <p className="mt-6 max-w-[48ch] text-lead text-muted">
          The link may be old, or the page has moved. The menu and your table are right where you left them.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/menu" variant="secondary">
            {ui.cta.viewMenu}
          </ButtonLink>
        </div>
        <p className="mt-10 text-small text-muted">
          Still lost?{" "}
          <a href={telHref()} className="link text-text">
            Call {siteConfig.contact.phoneDisplay}
          </a>
        </p>
      </Container>
    </main>
  );
}
