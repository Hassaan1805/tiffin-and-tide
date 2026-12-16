import { Clock, MapPin } from "lucide-react";

import { OpenStatus } from "@/components/layout/open-status";
import { TodayHours } from "@/components/layout/today-hours";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { renderEmphasis } from "@/components/ui/heading";
import { Photo } from "@/components/ui/photo";
import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";
import { directionsHref } from "@/lib/links";
import { ui } from "@/lib/ui";

function HeroActions({ onDark = false }: { onDark?: boolean }) {
  const { reservations } = siteConfig;
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <ButtonLink href="/menu" size="lg">
        {ui.cta.viewMenu}
      </ButtonLink>
      {reservations.enabled && (
        <ButtonLink href="/reserve" size="lg" variant={onDark ? "inverse" : "secondary"}>
          {ui.cta.reserveTable}
        </ButtonLink>
      )}
    </div>
  );
}

/** Hours and location card that overlaps the hero photo. */
function VisitCard({ className }: { className?: string }) {
  const { hours, contact } = siteConfig;
  return (
    <div className={className}>
      <div className="flex flex-col gap-3 rounded-md bg-surface p-5 text-text shadow-md">
        <OpenStatus hours={hours} className="self-start" />
        <p className="flex items-center gap-2 text-small">
          <Clock className="size-4 text-muted" aria-hidden />
          <span className="text-muted">{ui.status.today}</span>
          <TodayHours hours={hours} className="font-semibold tabular-nums" />
        </p>
        <a
          href={directionsHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="link flex items-center gap-2 text-small font-medium"
        >
          <MapPin className="size-4 text-muted" aria-hidden />
          {contact.address.neighbourhood}, {contact.address.city}
          <span className="sr-only">: {ui.cta.directions} {ui.newTab}</span>
        </a>
      </div>
    </div>
  );
}

export function Hero() {
  const { hero } = siteConfig.home;
  const headline = renderEmphasis(t(hero.headline));

  if (hero.layout === "fullbleed") {
    return (
      <section data-tone="inverse" className="relative isolate overflow-hidden bg-inverse text-on-inverse">
        <Photo image={hero.image} sizes="100vw" priority className="absolute inset-0 -z-10" />
        {/* Scrim guarantees ≥ 4.5:1 for the white text on any photo (DESIGN.md §2b). */}
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(23_18_15/0.82)_0%,rgb(23_18_15/0.5)_50%,rgb(23_18_15/0.15)_100%)]"
          aria-hidden
        />
        <Container size="wide" className="flex min-h-[78svh] flex-col justify-end gap-6 pt-32 pb-12 md:pb-20">
          <p className="eyebrow">{t(hero.eyebrow)}</p>
          <h1 className="max-w-[14ch] text-display">{headline}</h1>
          <p className="max-w-[46ch] text-lead">{t(hero.subheadline)}</p>
          <HeroActions onDark />
        </Container>
      </section>
    );
  }

  return (
    <section className="overflow-hidden">
      <Container size="wide" className="grid items-center gap-10 pt-8 pb-16 md:pt-12 lg:grid-cols-12 lg:gap-12 lg:pt-16 lg:pb-24">
        <div className="flex flex-col gap-6 lg:col-span-6 xl:col-span-5">
          <p className="eyebrow">{t(hero.eyebrow)}</p>
          <h1 className="max-w-[12ch] text-display">{headline}</h1>
          <p className="max-w-[44ch] text-lead text-muted">{t(hero.subheadline)}</p>
          <HeroActions />
        </div>

        <div className="relative lg:col-span-6 xl:col-span-7">
          <Photo
            image={hero.image}
            sizes="(min-width: 1280px) 56vw, (min-width: 1024px) 50vw, 100vw"
            priority
            aspect="aspect-[4/3] lg:aspect-[5/4]"
            className="rounded-lg"
          />
          <VisitCard className="relative -mt-12 ml-4 w-[min(18rem,calc(100%-2rem))] sm:absolute sm:bottom-6 sm:-left-6 sm:mt-0 sm:ml-0 lg:-left-12" />
        </div>
      </Container>
    </section>
  );
}
