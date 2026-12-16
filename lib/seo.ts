import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";
import type { ImageAsset } from "@/types/site";

/** Per-page metadata: title (via the template), description, canonical URL, Open Graph and Twitter. */
export function pageMetadata({
  title,
  description,
  path,
  image = siteConfig.seo.ogImage,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: ImageAsset;
  noIndex?: boolean;
}): Metadata {
  const fullTitle = siteConfig.seo.titleTemplate.replace("%s", title);
  const images = [{ url: image.src, width: image.width, height: image.height, alt: t(image.alt) }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, images, type: "website", locale: "en_IN", siteName: siteConfig.brand.name },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.src] },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
