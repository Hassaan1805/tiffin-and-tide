import { ArrowUpRight, AtSign, ChevronDown, Mail, MessageCircle, Phone } from "lucide-react";

import { MapEmbed, VisitDetails } from "@/components/location/visit-details";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";
import { telHref, whatsappChatHref } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/structured-data";
import { ui } from "@/lib/ui";

export const metadata = pageMetadata({
  title: "Contact & directions",
  description: `Address, opening hours, phone and WhatsApp for ${siteConfig.brand.name}, ${siteConfig.contact.address.neighbourhood}, ${siteConfig.contact.address.city}.`,
  path: "/contact",
});

export default function ContactPage() {
  const { contact, social, faqs } = siteConfig;
  const faq = faqSchema();

  return (
    <>
      {faq && <JsonLd data={faq} />}
      <Section>
        <Container size="wide" className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-10 lg:col-span-5">
            <PageIntro page="contact" />
            <div className="flex flex-col gap-3">
              <ButtonLink href={whatsappChatHref()} variant="whatsapp" size="lg">
                <MessageCircle className="size-5" aria-hidden />
                {ui.cta.chatWhatsApp}
              </ButtonLink>
              <div className="grid gap-3 sm:grid-cols-2">
                <ButtonLink href={telHref()} variant="secondary">
                  <Phone className="size-4" aria-hidden />
                  {contact.phoneDisplay}
                </ButtonLink>
                <ButtonLink href={`mailto:${contact.email}`} variant="secondary">
                  <Mail className="size-4" aria-hidden />
                  Email us
                </ButtonLink>
              </div>
            </div>
            <VisitDetails showCall={false} />
            {(social.instagram || social.external.length > 0) && (
              <ul className="flex flex-wrap gap-x-5 gap-y-1 text-small">
                {social.instagram && (
                  <li>
                    <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-12 items-center gap-1.5">
                      <AtSign className="size-4" aria-hidden />
                      {social.instagram.handle}
                    </a>
                  </li>
                )}
                {social.external.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-12 items-center gap-1">
                      {l.label}
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <MapEmbed className="aspect-[4/5] sm:aspect-[4/3] lg:sticky lg:top-28 lg:col-span-7 lg:aspect-auto lg:h-[calc(100dvh-9rem)]" />
        </Container>
      </Section>

      {faqs.length > 0 && (
        <Section tone="alt" aria-labelledby="faq-title">
          <Container size="narrow">
            <Heading id="faq-title" eyebrow={t(siteConfig.faqHeading.eyebrow)} title={t(siteConfig.faqHeading.title)} className="mb-10" />
            {/* Native <details>: keyboard-accessible with no JavaScript. */}
            <div className="divide-y divide-border border-y border-border">
              {faqs.map((f, i) => (
                <details key={i} className="group py-1">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-h4 [&::-webkit-details-marker]:hidden">
                    {t(f.question)}
                    <ChevronDown className="size-5 shrink-0 text-muted transition-transform duration-250 group-open:rotate-180" aria-hidden />
                  </summary>
                  <p className="pb-5 text-muted">{t(f.answer)}</p>
                </details>
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
