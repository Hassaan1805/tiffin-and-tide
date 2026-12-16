import type { GridImage } from "@/components/gallery/gallery-grid";
import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";

/** Gallery images from config, with alt text resolved for the client grid. */
export function getGridImages(limit?: number): GridImage[] {
  const images = siteConfig.gallery.map((img) => ({
    src: img.src,
    alt: t(img.alt),
    category: img.category,
    span: img.span ?? "normal",
  }));
  return limit ? images.slice(0, limit) : images;
}
