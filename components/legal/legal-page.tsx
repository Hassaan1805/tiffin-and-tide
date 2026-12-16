import { CircleExclamationPoint } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";
import type { LegalSection } from "@/types/site";

export function LegalPage({ title, sections }: { title: string; sections: LegalSection[] }) {
  const { legal, contact } = siteConfig;
  const updated = new Date(`${legal.lastUpdated}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <Section>
      <Container size="narrow" className="flex flex-col gap-8">
        {legal.isPlaceholder && (
          <p className="flex gap-2 rounded-md border border-error p-4 text-small text-error" role="note">
            <CircleExclamationPoint className="mt-0.5 size-4 shrink-0" aria-hidden />
            Placeholder text: replace before launch. Have this reviewed for the business and current Indian law
            (including the DPDP Act, 2023).
          </p>
        )}
        <div>
          <h1 className="text-h1">{title}</h1>
          <p className="mt-3 text-small text-muted">
            {legal.businessLegalName} · Last updated {updated}
          </p>
        </div>
        {sections.map((s, i) => (
          <section key={i} className="flex flex-col gap-3">
            <h2 className="text-h3">{t(s.heading)}</h2>
            {s.body.map((p, j) => (
              <p key={j} className="text-muted">
                {t(p)}
              </p>
            ))}
          </section>
        ))}
        <p className="border-t border-border pt-6 text-small text-muted">
          Questions? Email{" "}
          <a href={`mailto:${contact.email}`} className="link text-text">
            {contact.email}
          </a>
          .
        </p>
      </Container>
    </Section>
  );
}
