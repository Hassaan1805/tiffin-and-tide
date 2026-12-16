import type { Metadata } from "next";
import Link from "next/link";

import { MenuBrowser } from "@/components/menu/menu-browser";
import { MenuNotes } from "@/components/menu/menu-notes";
import { siteConfig } from "@/config/site";
import { menu } from "@/data/menu";
import { t } from "@/lib/i18n";
import { telHref } from "@/lib/links";

/*
 * /m: the table QR menu. No header, photos, motion or ordering code, so it
 * loads fast on weak café Wi-Fi. Same data as /menu.
 */
export const metadata: Metadata = {
  title: "Menu",
  description: `${siteConfig.brand.name} table menu.`,
  alternates: { canonical: "/menu" },
  robots: { index: false, follow: true },
};

export default function QrMenuPage() {
  const { brand, hours, contact } = siteConfig;
  return (
    <main id="main" className="min-h-dvh">
      <header className="px-5 pt-6 pb-4 sm:px-8">
        <div className="mx-auto flex max-w-page items-end justify-between gap-4">
          <div>
            <p className="font-display text-[1.375rem] leading-none font-semibold">{brand.name}</p>
            <h1 className="mt-2 font-sans text-caption font-medium tracking-[0.14em] text-muted uppercase">
              Menu · {t(menu.updatedLabel)}
            </h1>
          </div>
          <Link href="/" className="link inline-flex min-h-12 items-center text-small text-muted">
            Website
          </Link>
        </div>
      </header>
      <MenuBrowser
        categories={menu.categories}
        mode="qr"
        ordering={null}
        hours={hours}
        whatsapp={contact.whatsapp}
        storageKey="qr"
      />
      <MenuNotes />
      <p className="px-5 pb-10 text-center text-small text-muted">
        Need anything? Wave at us, or{" "}
        <a href={telHref()} className="link text-text">
          call {contact.phoneDisplay}
        </a>
      </p>
    </main>
  );
}
