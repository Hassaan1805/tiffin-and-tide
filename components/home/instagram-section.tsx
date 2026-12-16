import { AtSign } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Photo } from "@/components/ui/photo";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** A styled grid of config images linking to Instagram. No embeds or scraping. */
export function InstagramSection() {
  const { instagram } = siteConfig.social;
  const content = siteConfig.home.instagram;
  if (!instagram || content.images.length === 0) return null;

  return (
    <Section aria-labelledby="instagram-title">
      <Container size="wide" className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-6 lg:col-span-4">
          <Heading id="instagram-title" eyebrow={`@${instagram.handle}`} title={t(content.title)} lead={t(content.body)} />
          <ButtonLink href={instagram.url} variant="secondary" className="self-start">
            <AtSign className="size-4" aria-hidden />
            Follow on Instagram
          </ButtonLink>
        </div>
        <ul className="grid grid-cols-3 gap-2 md:gap-3 lg:col-span-8">
          {content.images.slice(0, 6).map((image, i) => (
            <li key={image.src}>
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-md"
                aria-label={`${t(image.alt)}, on Instagram ${ui.newTab}`}
                tabIndex={i === 0 ? 0 : -1}
              >
                <Photo
                  image={image}
                  alt=""
                  sizes="(min-width: 1024px) 20vw, 33vw"
                  aspect="aspect-square"
                  imgClassName="transition-transform duration-[600ms] ease-soft motion-safe:md:group-hover:scale-[1.05]"
                />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
