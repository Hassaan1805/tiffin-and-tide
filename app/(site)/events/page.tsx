import { AtSign } from "lucide-react";

import { EventCard } from "@/components/events/event-card";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { getUpcomingEvents } from "@/lib/events";
import { t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { eventSchema } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "Events",
  description: t(siteConfig.pages.events.lead),
  path: "/events",
});

export default function EventsPage() {
  const events = getUpcomingEvents();
  const { instagram } = siteConfig.social;

  return (
    <Section>
      {events.length > 0 && <JsonLd data={events.map(eventSchema)} />}
      <Container className="flex flex-col gap-12">
        <PageIntro page="events" />
        {events.length > 0 ? (
          <div className="flex flex-col gap-8">
            {events.map((event) => (
              <EventCard key={event.id} event={event} headingLevel="h2" />
            ))}
            {siteConfig.demoMode && <p className="text-caption text-muted">Demo content: sample events.</p>}
          </div>
        ) : (
          <div className="flex flex-col items-start gap-4 rounded-lg border border-dashed border-input-border p-8">
            <p className="font-display text-h3">Nothing on the calendar right now.</p>
            <p className="text-muted">New events go up on Instagram first.</p>
            {instagram && (
              <ButtonLink href={instagram.url} variant="secondary">
                <AtSign className="size-4" aria-hidden />
                {instagram.handle}
              </ButtonLink>
            )}
          </div>
        )}
      </Container>
    </Section>
  );
}
