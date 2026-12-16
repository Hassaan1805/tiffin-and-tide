import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Price } from "@/components/ui/price";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { VegMark } from "@/components/ui/veg-mark";
import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";
import { displayPrice, getCategoryById } from "@/lib/menu";
import type { MenuCategory } from "@/types/menu";
import { ui } from "@/lib/ui";

/** Printed-menu feel: text columns divided by rules, bestsellers first. */
export function MenuPreview() {
  const { menuPreview } = siteConfig.home;
  const categories = menuPreview.categoryIds
    .map(getCategoryById)
    .filter((c): c is MenuCategory => Boolean(c));

  return (
    <Section aria-labelledby="menu-preview-title">
      <Container>
        <Heading
          id="menu-preview-title"
          eyebrow={t(menuPreview.eyebrow)}
          title={t(menuPreview.title)}
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
          {categories.map((category, ci) => {
            const items = [...category.items]
              .filter((i) => i.available)
              .sort((a, b) => Number(b.tags?.includes("bestseller") ?? false) - Number(a.tags?.includes("bestseller") ?? false))
              .slice(0, menuPreview.itemsPerCategory);
            return (
              <Reveal key={category.id} delay={ci * 0.06} className="md:px-8 md:first:pl-0 md:last:pr-0">
                <h3 className="text-h3">{t(category.name)}</h3>
                {category.description && <p className="mt-2 text-small text-muted">{t(category.description)}</p>}
                <ul className="mt-6 flex flex-col gap-5">
                  {items.map((item) => (
                    <li key={item.id} className="flex items-start gap-3">
                      <VegMark diet={item.diet} className="mt-1.5" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-3">
                          <p className="font-display text-h4">{t(item.name)}</p>
                          <span className="mb-1 hidden flex-1 border-b border-dotted border-input-border min-[360px]:block" aria-hidden />
                          <Price label={displayPrice(item)} className="text-small" />
                        </div>
                        <p className="mt-1 line-clamp-1 text-small text-muted">{t(item.description)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/menu#${category.id}`}
                  className="link mt-6 inline-flex min-h-12 items-center gap-1 text-small font-semibold"
                >
                  All {t(category.name).toLowerCase()}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <ButtonLink href="/menu" size="lg">
            {ui.cta.viewMenu}
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
