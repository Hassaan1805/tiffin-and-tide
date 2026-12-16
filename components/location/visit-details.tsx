import { Car, MapPin, Phone } from "lucide-react";

import { OpenStatus } from "@/components/layout/open-status";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { getWeekSchedule } from "@/lib/hours";
import { t } from "@/lib/i18n";
import { directionsHref, formatAddress, landmark, telHref } from "@/lib/links";
import { ui } from "@/lib/ui";

/**
 * Address, actions, hours table and parking. Shared by the home page and
 * /contact (which has its own call button, so it passes showCall={false}).
 */
export function VisitDetails({ showCall = true }: { showCall?: boolean }) {
  const { contact, hours } = siteConfig;
  return (
    <div className="flex flex-col gap-8">
      <address className="flex flex-col gap-2 not-italic">
        <p className="flex items-start gap-3 text-lead">
          <MapPin className="mt-1.5 size-5 shrink-0 text-primary" aria-hidden />
          {formatAddress()}
        </p>
        {landmark() && <p className="pl-8 text-small text-muted">{landmark()}</p>}
      </address>

      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={directionsHref()}>
          <MapPin className="size-4" aria-hidden />
          {ui.cta.directions}
        </ButtonLink>
        {showCall && (
          <ButtonLink href={telHref()} variant="secondary">
            <Phone className="size-4" aria-hidden />
            {ui.cta.call} {contact.phoneDisplay}
          </ButtonLink>
        )}
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between gap-4">
          <h3 className="font-sans text-small font-semibold">{ui.footer.hours}</h3>
          <OpenStatus hours={hours} />
        </div>
        <table className="w-full text-small">
          <caption className="sr-only">Opening hours</caption>
          <tbody>
            {getWeekSchedule(hours).map((row) => (
              <tr key={row.day} className="border-b border-border">
                <th scope="row" className="py-2 pr-4 text-left font-normal text-muted">
                  {row.label}
                </th>
                <td className="py-2 text-right tabular-nums">{row.hours}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {hours.note && <p className="mt-3 text-caption text-muted">{t(hours.note)}</p>}
      </div>

      {contact.parkingNote && (
        <p className="flex items-start gap-3 text-small text-muted">
          <Car className="mt-0.5 size-4 shrink-0" aria-hidden />
          {t(contact.parkingNote)}
        </p>
      )}
    </div>
  );
}

/** Lazy Google Maps embed (no API key). Loads only when scrolled near. */
export function MapEmbed({ className }: { className?: string }) {
  const { contact, brand } = siteConfig;
  return (
    <div className={className}>
      <iframe
        src={contact.mapsEmbedUrl}
        title={`Map showing ${brand.name}, ${contact.address.neighbourhood}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="size-full rounded-lg border-0 bg-surface-2"
        allowFullScreen
      />
    </div>
  );
}
