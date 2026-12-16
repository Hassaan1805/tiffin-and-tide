import { ArrowRight } from "lucide-react";

import { EventCard } from "@/components/events/event-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { getUpcomingEvents } from "@/lib/events";
import { t } from "@/lib/i18n";

/** Renders nothing when events are disabled or none are upcoming. */
export function EventsSection() {
  const events = getUpcomingEvents().slice(0, 2);
  if (events.length === 0) return null;
  const heading = siteConfig.home.headings.events;

  return (
    <Section tone="alt" aria-labelledby="events-title">
      <Container>
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Heading id="events-title" eyebrow={t(heading.eyebrow)} title={t(heading.title)} />
          <ButtonLink href="/events" variant="ghost" className="self-start md:self-auto">
            All events
            <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
          </ButtonLink>
        </div>
        <div className="flex flex-col gap-6">
          {events.map((event, i) => (
            <Reveal key={event.id} delay={i * 0.06}>
              <EventCard event={event} />
            </Reveal>
          ))}
        </div>
        {siteConfig.demoMode && <p className="mt-6 text-caption text-muted">Demo content: sample events.</p>}
      </Container>
    </Section>
  );
}
