import { MenuBrowser } from "@/components/menu/menu-browser";
import { MenuNotes } from "@/components/menu/menu-notes";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { PageIntro } from "@/components/ui/page-intro";
import { siteConfig } from "@/config/site";
import { menu } from "@/data/menu";
import { pageMetadata } from "@/lib/seo";
import { menuSchema } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "Menu",
  description: `The full ${siteConfig.brand.name} menu with prices: coffee, cold brews, all-day breakfast, sandwiches, pasta, desserts and bakes. Order on WhatsApp for pickup or delivery.`,
  path: "/menu",
});

export default function MenuPage() {
  const { ordering, hours, contact, brand } = siteConfig;
  return (
    <>
      <JsonLd data={menuSchema()} />
      <Container size="page" className="pt-10 pb-8 md:pt-16">
        <PageIntro page="menu" />
      </Container>
      <MenuBrowser
        categories={menu.categories}
        mode="full"
        ordering={ordering.enabled ? ordering : null}
        hours={hours}
        whatsapp={contact.whatsapp}
        storageKey={`order:${brand.shortName}`}
      />
      <MenuNotes />
    </>
  );
}
