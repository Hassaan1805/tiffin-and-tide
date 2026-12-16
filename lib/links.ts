import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";
import { waLink } from "@/lib/whatsapp";

export function telHref(phone: string = siteConfig.contact.phone): string {
  return `tel:${phone}`;
}

/** wa.me link to the cafe, optionally with a pre-filled message. */
export function whatsappHref(message?: string): string {
  return waLink(siteConfig.contact.whatsapp, message);
}

/** WhatsApp chat link with the cafe's greeting pre-filled. */
export function whatsappChatHref(): string {
  return whatsappHref(`Hi ${siteConfig.brand.shortName}!`);
}

export function directionsHref(): string {
  return siteConfig.contact.directionsUrl;
}

/** "Ground floor, 12 Perry Cross Road, Bandra West, Mumbai 400050" */
export function formatAddress(): string {
  const a = siteConfig.contact.address;
  return [a.line1, a.line2, a.neighbourhood, `${a.city} ${a.postalCode}`].filter(Boolean).join(", ");
}

export function landmark(): string | undefined {
  const l = siteConfig.contact.address.landmark;
  return l ? t(l) : undefined;
}
