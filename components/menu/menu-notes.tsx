import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { menu } from "@/data/menu";
import { t } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Legal and allergen notes that must appear with the menu. */
export function MenuNotes() {
  const { menu: settings, contact } = siteConfig;
  return (
    <Container size="page" className="pb-16">
      <div className="flex flex-col gap-2 border-t border-border pt-6 text-caption text-muted">
        <p className="font-medium text-text">{t(settings.allergenNote)}</p>
        <p>
          {t(settings.taxNote)} {t(settings.availabilityNote)}
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          <span>
            {ui.footer.fssai} <span className="tabular-nums">{contact.fssaiNumber}</span>
          </span>
          <span>{t(menu.updatedLabel)}</span>
        </p>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 14 14" className="text-veg" aria-hidden>
              <rect x="0.75" y="0.75" width="12.5" height="12.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="7" cy="7" r="3.25" fill="currentColor" />
            </svg>
            {ui.diet.veg}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 14 14" className="text-nonveg" aria-hidden>
              <rect x="0.75" y="0.75" width="12.5" height="12.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M7 3.4 L10.6 10 H3.4 Z" fill="currentColor" />
            </svg>
            {ui.diet.nonveg} / {ui.diet.egg.toLowerCase()}
          </span>
        </p>
      </div>
    </Container>
  );
}
