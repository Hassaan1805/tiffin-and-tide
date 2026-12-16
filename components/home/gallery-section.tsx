import { ArrowRight } from "lucide-react";

import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { getGridImages } from "@/lib/gallery";
import { t } from "@/lib/i18n";

export function GallerySection() {
  const { gallery } = siteConfig.home.headings;
  return (
    <Section tone="alt" aria-labelledby="gallery-title">
      <Container size="wide">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Heading id="gallery-title" eyebrow={t(gallery.eyebrow)} title={t(gallery.title)} />
          <ButtonLink href="/gallery" variant="ghost" className="self-start md:self-auto">
            More photos
            <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
          </ButtonLink>
        </div>
        <GalleryGrid images={getGridImages(7)} />
      </Container>
    </Section>
  );
}
