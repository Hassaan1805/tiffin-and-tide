import { LegalPage } from "@/components/legal/legal-page";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: `How ${siteConfig.brand.name} handles the details you share when booking or ordering.`,
  path: "/privacy",
  noIndex: siteConfig.legal.isPlaceholder,
});

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" sections={siteConfig.legal.privacy} />;
}
