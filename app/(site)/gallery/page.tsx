import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { Container } from "@/components/ui/container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { getGridImages } from "@/lib/gallery";
import { t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gallery",
  description: t(siteConfig.pages.gallery.lead),
  path: "/gallery",
  image: siteConfig.gallery[0],
});

export default function GalleryPage() {
  return (
    <Section>
      <Container size="wide" className="flex flex-col gap-10">
        <PageIntro page="gallery" />
        <GalleryGrid images={getGridImages()} showFilters />
      </Container>
    </Section>
  );
}
