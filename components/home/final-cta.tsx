import { MessageCircle } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { renderEmphasis } from "@/components/ui/heading";
import { Photo } from "@/components/ui/photo";
import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Photo band with a heavy scrim; text stays above 4.5:1 on any image. */
export function FinalCta() {
  const { finalCta } = siteConfig.home;
  const { reservations, ordering } = siteConfig;

  return (
    <section data-tone="inverse" aria-labelledby="final-cta-title" className="relative isolate overflow-hidden bg-inverse text-on-inverse">
      <Photo image={finalCta.image} alt="" sizes="100vw" className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-[rgb(23_18_15/0.72)]" aria-hidden />
      <Container className="flex flex-col items-center gap-6 py-24 text-center md:py-32">
        <h2 id="final-cta-title" className="max-w-[16ch] text-h1">
          {renderEmphasis(t(finalCta.title))}
        </h2>
        <p className="max-w-[44ch] text-lead">{t(finalCta.body)}</p>
        <div className="mt-2 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          {reservations.enabled && (
            <ButtonLink href="/reserve" size="lg">
              {ui.cta.reserveTable}
            </ButtonLink>
          )}
          {ordering.enabled && (
            <ButtonLink href="/menu" size="lg" variant="inverse">
              <MessageCircle className="size-4" aria-hidden />
              {ui.cta.orderWhatsApp}
            </ButtonLink>
          )}
        </div>
      </Container>
    </section>
  );
}
