import { ArrowUpRight, AtSign, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { getWeekSchedule } from "@/lib/hours";
import { t } from "@/lib/i18n";
import { directionsHref, formatAddress, landmark, telHref } from "@/lib/links";
import { getNavItems } from "@/lib/nav";
import { ui } from "@/lib/ui";

function ColumnTitle({ children }: { children: string }) {
  return <h2 className="eyebrow mb-4">{children}</h2>;
}

export function Footer() {
  const { brand, contact, hours, social, reservations, demoMode } = siteConfig;
  const schedule = getWeekSchedule(hours);
  const links = [...getNavItems(), ...(reservations.enabled ? [{ href: "/reserve", label: ui.nav.reserve }] : [])];
  const year = new Date().getFullYear();

  return (
    <footer data-tone="inverse" className="bg-inverse text-on-inverse" data-print-hide>
      {/* Extra bottom padding on mobile keeps the last line clear of the sticky action bar. */}
      <Container size="wide" className="pt-16 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pt-24 md:pb-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.1fr_0.9fr] lg:gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Logo tone="inverse" />
            <p className="max-w-[34ch] text-small text-muted">{t(brand.tagline)}</p>
            {social.instagram && (
              <a
                href={social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex min-h-12 items-center gap-2 self-start text-small font-medium"
              >
                <AtSign className="size-4" aria-hidden />
                {social.instagram.handle}
                <span className="sr-only">on Instagram {ui.newTab}</span>
              </a>
            )}
          </div>

          {/* Visit */}
          <div>
            <ColumnTitle>{ui.footer.visit}</ColumnTitle>
            <address className="flex flex-col gap-3 text-small not-italic">
              <a
                href={directionsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3"
              >
                <MapPin className="mt-1 size-4 shrink-0 text-muted" aria-hidden />
                <span>
                  <span className="group-hover:underline">{formatAddress()}</span>
                  {landmark() && <span className="mt-1 block text-muted">{landmark()}</span>}
                  <span className="sr-only"> {ui.newTab}</span>
                </span>
              </a>
              <a href={telHref()} className="flex min-h-12 items-center gap-3 font-medium hover:underline">
                <Phone className="size-4 shrink-0 text-muted" aria-hidden />
                {contact.phoneDisplay}
              </a>
              <a href={`mailto:${contact.email}`} className="link self-start text-muted">
                {contact.email}
              </a>
            </address>
          </div>

          {/* Hours */}
          <div>
            <ColumnTitle>{ui.footer.hours}</ColumnTitle>
            <table className="w-full text-small">
              <caption className="sr-only">Opening hours</caption>
              <tbody>
                {schedule.map((row) => (
                  <tr key={row.day} className="border-b border-border last:border-b-0">
                    <th scope="row" className="py-1.5 pr-4 text-left font-normal text-muted">
                      {row.label}
                    </th>
                    <td className="py-1.5 text-right tabular-nums">{row.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {hours.note && <p className="mt-3 text-caption text-muted">{t(hours.note)}</p>}
          </div>

          {/* Explore */}
          <div>
            <ColumnTitle>{ui.footer.explore}</ColumnTitle>
            <ul className="grid grid-cols-2 gap-x-4 lg:grid-cols-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center text-small hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            {social.external.length > 0 && (
              <>
                <h3 className="mt-6 mb-2 font-sans text-caption font-medium text-muted">{ui.footer.elsewhere}</h3>
                <ul className="flex flex-wrap gap-x-4">
                  {social.external.map((l) => (
                    <li key={l.url}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1 text-small hover:underline"
                      >
                        {l.label}
                        <ArrowUpRight className="size-3.5 text-muted" aria-hidden />
                        <span className="sr-only">{ui.newTab}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-6 text-caption text-muted md:flex-row md:items-center md:justify-between">
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <span>
              {ui.footer.fssai} <span className="tabular-nums">{contact.fssaiNumber}</span>
            </span>
            {contact.gstNumber && (
              <span>
                {ui.footer.gst} <span className="tabular-nums">{contact.gstNumber}</span>
              </span>
            )}
            {demoMode && <span>{ui.footer.demo}</span>}
          </p>
          <p className="flex flex-wrap items-center gap-x-4">
            <span>
              © {year} {brand.name}
            </span>
            <Link href="/privacy" className="inline-flex min-h-11 items-center hover:underline">
              {ui.footer.privacy}
            </Link>
            <Link href="/terms" className="inline-flex min-h-11 items-center hover:underline">
              {ui.footer.terms}
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
