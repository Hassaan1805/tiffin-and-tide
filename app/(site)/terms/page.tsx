import { LegalPage } from "@/components/legal/legal-page";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms",
  description: `Terms for reservations and orders at ${siteConfig.brand.name}.`,
  path: "/terms",
  noIndex: siteConfig.legal.isPlaceholder,
});

export default function TermsPage() {
  return <LegalPage title="Terms" sections={siteConfig.legal.terms} />;
}
