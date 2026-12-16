import { Logo } from "@/components/layout/logo";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { NavLinks } from "@/components/layout/nav-links";
import { OpenStatus } from "@/components/layout/open-status";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { directionsHref, formatAddress, telHref } from "@/lib/links";
import { getNavItems } from "@/lib/nav";
import { ui } from "@/lib/ui";

/**
 * Sticky header. A server component: only the status pill, the active-link
 * underline and the mobile drawer run in the browser.
 */
export function Header() {
  const items = getNavItems();
  const { reservations, ordering, hours, contact, brand } = siteConfig;
  const reserveHref = reservations.enabled ? "/reserve" : undefined;
  const orderHref = ordering.enabled ? "/menu" : undefined;

  return (
    <header
      className="sticky top-0 z-40 border-b border-border/70 bg-bg/90 backdrop-blur-md supports-[backdrop-filter]:bg-bg/80"
      data-print-hide
    >
      <Container size="wide" className="flex h-16 items-center gap-3 lg:h-20">
        <Logo />
        <NavLinks items={items} label={ui.nav.primaryNav} className="ml-6 hidden lg:block xl:ml-10" />

        <div className="ml-auto flex items-center gap-2 lg:gap-3">
          <OpenStatus hours={hours} className="hidden md:inline-flex" />
          <OpenStatus hours={hours} compact className="md:hidden" />
          {reserveHref && (
            <ButtonLink href={reserveHref} variant="secondary" size="sm" className="hidden lg:inline-flex">
              {ui.nav.reserve}
            </ButtonLink>
          )}
          {orderHref && (
            <ButtonLink href={orderHref} size="sm" className="hidden md:inline-flex">
              {ui.nav.order}
            </ButtonLink>
          )}
          <div className="lg:hidden">
            <MobileMenu
              items={items}
              hours={hours}
              title={brand.shortName}
              reserveHref={reserveHref}
              orderHref={orderHref}
              phoneHref={telHref()}
              phoneDisplay={contact.phoneDisplay}
              address={formatAddress()}
              directionsUrl={directionsHref()}
            />
          </div>
        </div>
      </Container>
    </header>
  );
}
