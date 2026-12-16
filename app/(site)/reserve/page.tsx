import { Clock, MessageCircle, Phone, Users } from "lucide-react";
import { notFound } from "next/navigation";

import { ReservationForm } from "@/components/reserve/reservation-form";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { getWeekSchedule } from "@/lib/hours";
import { t } from "@/lib/i18n";
import { telHref, whatsappHref } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Reserve a table",
  description: `Book a table at ${siteConfig.brand.name}, ${siteConfig.contact.address.neighbourhood}. Pick a date and time, and we'll confirm on WhatsApp or by phone.`,
  path: "/reserve",
});

export default function ReservePage() {
  const { reservations, hours, brand, contact } = siteConfig;
  if (!reservations.enabled) notFound();

  return (
    <Section spacing="default">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <PageIntro page="reserve" className="mb-10" />
          <ReservationForm reservations={reservations} hours={hours} cafeName={brand.shortName} whatsapp={contact.whatsapp} />
        </div>

        <aside className="flex flex-col gap-6 lg:col-span-5 lg:pt-32">
          <Card className="flex flex-col gap-4">
            <h2 className="flex items-center gap-2 font-sans text-small font-semibold">
              <Users className="size-4 text-primary" aria-hidden />
              Bigger group?
            </h2>
            <p className="text-small text-muted">{t(reservations.largeGroupNote)}</p>
            <ButtonLink href={whatsappHref(`Hi ${brand.shortName}! I'd like to book for a larger group.`)} variant="whatsapp">
              <MessageCircle className="size-4" aria-hidden />
              Message us
            </ButtonLink>
          </Card>
          <Card variant="outline" className="flex flex-col gap-3">
            <h2 className="flex items-center gap-2 font-sans text-small font-semibold">
              <Clock className="size-4 text-primary" aria-hidden />
              Opening hours
            </h2>
            <table className="w-full text-small">
              <tbody>
                {getWeekSchedule(hours).map((row) => (
                  <tr key={row.day}>
                    <th scope="row" className="py-1 text-left font-normal text-muted">
                      {row.label}
                    </th>
                    <td className="py-1 text-right tabular-nums">{row.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          <p className="flex items-center gap-2 text-small text-muted">
            <Phone className="size-4" aria-hidden />
            Prefer to call?{" "}
            <a href={telHref()} className="link font-medium text-text">
              {contact.phoneDisplay}
            </a>
          </p>
        </aside>
      </Container>
    </Section>
  );
}
