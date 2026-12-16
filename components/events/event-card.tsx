import { ArrowUpRight, MessageCircle } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { t } from "@/lib/i18n";
import { whatsappHref } from "@/lib/links";
import type { CafeEvent } from "@/types/site";

const tz = () => siteConfig.hours.timezone;

function part(iso: string, opts: Intl.DateTimeFormatOptions) {
  return new Date(iso).toLocaleString("en-IN", { timeZone: tz(), ...opts });
}

export function eventWhen(event: CafeEvent): string {
  const day = part(event.start, { weekday: "long", day: "numeric", month: "long" });
  const start = part(event.start, { hour: "numeric", minute: "2-digit" });
  const end = event.end ? ` – ${part(event.end, { hour: "numeric", minute: "2-digit" })}` : "";
  return `${day}, ${start}${end}`;
}

/** Horizontal editorial card with a large date block. */
export function EventCard({ event, headingLevel = "h3" }: { event: CafeEvent; headingLevel?: "h2" | "h3" }) {
  const Title = headingLevel;
  const title = t(event.title);
  const bookHref = event.bookingUrl ?? whatsappHref(`Hi ${siteConfig.brand.shortName}! I'd like to book a spot for "${title}".`);

  return (
    <article className="grid overflow-hidden rounded-lg bg-surface shadow-sm sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="relative">
        <Photo image={event.image} sizes="(min-width: 640px) 40vw, 100vw" aspect="aspect-[16/10] sm:aspect-auto" className="sm:h-full" />
        <div className="absolute top-4 left-4 flex flex-col items-center rounded-md bg-surface px-3 py-2 text-text shadow-md">
          <span className="text-caption font-semibold text-primary uppercase">{part(event.start, { month: "short" })}</span>
          <span className="font-display text-h3 leading-none tabular-nums">{part(event.start, { day: "numeric" })}</span>
        </div>
      </div>
      <div className="flex flex-col gap-3 p-6 md:p-8">
        <p className="text-caption font-semibold text-muted">{eventWhen(event)}</p>
        <Title className="text-h3">{title}</Title>
        <p className="text-small text-muted">{t(event.description)}</p>
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-small">
          <span className="font-semibold">{event.price === null ? "Free entry" : formatPrice(event.price)}</span>
          {event.capacityNote && <span className="text-muted">{t(event.capacityNote)}</span>}
        </p>
        <ButtonLink
          href={bookHref}
          variant={event.bookingUrl ? "primary" : "whatsapp"}
          className={cn("mt-2 self-start")}
        >
          {event.bookingUrl ? (
            <>
              Book a spot <ArrowUpRight className="size-4" aria-hidden />
            </>
          ) : (
            <>
              <MessageCircle className="size-4" aria-hidden /> Book on WhatsApp
            </>
          )}
        </ButtonLink>
      </div>
    </article>
  );
}
