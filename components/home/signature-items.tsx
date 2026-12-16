import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Photo } from "@/components/ui/photo";
import { Price } from "@/components/ui/price";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { VegMark } from "@/components/ui/veg-mark";
import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";
import { displayPrice, getItemById } from "@/lib/menu";
import type { MenuItem } from "@/types/menu";

function itemHref(item: MenuItem) {
  return `/menu#item-${item.id}`;
}

/** One large feature plus a stack of smaller ones: deliberately not a 3-up grid. */
export function SignatureItems() {
  const { signature } = siteConfig.home;
  const items = signature.itemIds.map(getItemById).filter((i): i is MenuItem => Boolean(i?.image));
  if (items.length === 0) return null;
  const [feature, ...rest] = items;

  return (
    <Section aria-labelledby="signature-title">
      <Container size="wide">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Heading id="signature-title" eyebrow={t(signature.eyebrow)} title={t(signature.title)} />
          <ButtonLink href="/menu" variant="ghost" className="self-start md:self-auto">
            See the full menu
            <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <Link href={itemHref(feature)} className="group block">
              <Photo
                image={feature.image!}
                sizes="(min-width: 1024px) 55vw, 100vw"
                aspect="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[6/5]"
                className="rounded-lg"
                imgClassName="transition-transform duration-[600ms] ease-soft motion-safe:md:group-hover:scale-[1.04]"
              />
              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <h3 className="flex items-center gap-3 text-h3">
                    <VegMark diet={feature.diet} size={16} />
                    {t(feature.name)}
                  </h3>
                  <p className="mt-2 max-w-[48ch] text-muted">{t(feature.description)}</p>
                </div>
                <Price label={displayPrice(feature)} className="pt-1 text-lead" />
              </div>
            </Link>
          </Reveal>

          <ul className="flex flex-col gap-6 lg:col-span-5 lg:gap-8 lg:pt-16">
            {rest.map((item, i) => (
              <li key={item.id}>
                <Reveal delay={(i + 1) * 0.06}>
                  <Link href={itemHref(item)} className="group grid grid-cols-[7rem_1fr] items-center gap-5 sm:grid-cols-[9rem_1fr]">
                    <Photo
                      image={item.image!}
                      sizes="(min-width: 640px) 9rem, 7rem"
                      aspect="aspect-square"
                      className="rounded-md"
                      imgClassName="transition-transform duration-[600ms] ease-soft motion-safe:md:group-hover:scale-[1.06]"
                    />
                    <div className="border-b border-border pb-5">
                      <h3 className="flex items-center gap-2.5 text-h4">
                        <VegMark diet={item.diet} />
                        {t(item.name)}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-small text-muted">{t(item.description)}</p>
                      <Price label={displayPrice(item)} className="mt-2 block text-small" />
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
