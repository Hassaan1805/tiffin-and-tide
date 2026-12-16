import { MapEmbed, VisitDetails } from "@/components/location/visit-details";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";

export function VisitSection() {
  const heading = siteConfig.home.headings.visit;
  return (
    <Section tone="alt" aria-labelledby="visit-title" id="visit">
      <Container size="wide" className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Heading id="visit-title" eyebrow={t(heading.eyebrow)} title={t(heading.title)} className="mb-10" />
          <VisitDetails />
        </div>
        <MapEmbed className="aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[32rem]" />
      </Container>
    </Section>
  );
}
