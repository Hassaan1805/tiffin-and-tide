import { Heading } from "@/components/ui/heading";
import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";
import type { PageKey } from "@/types/site";

/** The h1 block at the top of an inner page, from config.pages. */
export function PageIntro({ page, className }: { page: PageKey; className?: string }) {
  const intro = siteConfig.pages[page];
  return <Heading as="h1" eyebrow={t(intro.eyebrow)} title={t(intro.title)} lead={t(intro.lead)} className={className} />;
}
