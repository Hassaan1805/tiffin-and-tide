"use client";

import { MapPin, Menu, Phone } from "lucide-react";
import { useState } from "react";

import { MobileNavLinks } from "@/components/layout/nav-links";
import { OpenStatus } from "@/components/layout/open-status";
import { ButtonLink } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import type { NavItem } from "@/lib/nav";
import { ui } from "@/lib/ui";
import type { HoursConfig } from "@/types/site";

export interface MobileMenuProps {
  items: NavItem[];
  hours: HoursConfig;
  title: string;
  reserveHref?: string;
  orderHref?: string;
  phoneHref: string;
  phoneDisplay: string;
  address: string;
  directionsUrl: string;
}

export function MobileMenu({
  items,
  hours,
  title,
  reserveHref,
  orderHref,
  phoneHref,
  phoneDisplay,
  address,
  directionsUrl,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="inline-flex size-12 items-center justify-center rounded-md text-text transition-colors hover:bg-text/5"
        aria-label={ui.nav.openMenu}
      >
        <Menu className="size-6" aria-hidden />
      </button>

      <Drawer
        open={open}
        onClose={close}
        title={title}
        side="right"
        footer={
          <div className="flex flex-col gap-3">
            {reserveHref && (
              <ButtonLink href={reserveHref} onClick={close} fullWidth>
                {ui.cta.reserveTable}
              </ButtonLink>
            )}
            {orderHref && (
              <ButtonLink href={orderHref} onClick={close} variant="secondary" fullWidth>
                {ui.cta.orderWhatsApp}
              </ButtonLink>
            )}
          </div>
        }
      >
        <OpenStatus hours={hours} className="mb-4" />
        <MobileNavLinks items={items} label={ui.nav.primaryNav} onNavigate={close} />
        <div className="mt-8 flex flex-col gap-1 text-small">
          <a href={phoneHref} className="flex min-h-12 items-center gap-3 font-medium">
            <Phone className="size-4 text-muted" aria-hidden />
            {phoneDisplay}
          </a>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-start gap-3 py-3 text-muted"
          >
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span>
              {address}
              <span className="sr-only"> {ui.newTab}</span>
            </span>
          </a>
        </div>
      </Drawer>
    </>
  );
}
