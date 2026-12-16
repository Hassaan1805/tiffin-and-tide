import {
  Baby,
  Car,
  Guitar,
  DoorOpen,
  Laptop,
  PawPrint,
  Plug,
  Snowflake,
  Sun,
  Wifi,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";
import type { AmenityKey } from "@/types/site";

export const amenityIcons: Record<AmenityKey, LucideIcon> = {
  wifi: Wifi,
  "pet-friendly": PawPrint,
  "outdoor-seating": Sun,
  "live-music": Guitar,
  "work-friendly": Laptop,
  "power-outlets": Plug,
  parking: Car,
  wheelchair: DoorOpen,
  "air-conditioned": Snowflake,
  "kid-friendly": Baby,
};

export function Amenities() {
  const { amenities } = siteConfig;
  const heading = siteConfig.home.headings.amenities;
  if (amenities.length === 0) return null;

  return (
    <Section spacing="sm" aria-labelledby="amenities-title" className="border-y border-border">
      <Container size="wide" className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <Heading id="amenities-title" eyebrow={t(heading.eyebrow)} title={t(heading.title)} size="h3" className="lg:col-span-3" />
        <ul className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-4">
          {amenities.map((a) => {
            const Icon = amenityIcons[a.key];
            return (
              <li key={a.key} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-2 text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-small font-semibold">{t(a.label)}</span>
                  {a.note && <span className="block text-caption text-muted">{t(a.note)}</span>}
                </span>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
