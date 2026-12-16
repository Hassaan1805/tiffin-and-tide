import { CalendarDays, MapPin, MessageCircle, Phone, UtensilsCrossed, type LucideIcon } from "lucide-react";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { directionsHref, telHref } from "@/lib/links";
import { ui } from "@/lib/ui";

interface Action {
  href: string;
  label: string;
  icon: LucideIcon;
  external?: boolean;
  highlight?: boolean;
}

/**
 * Mobile-only bottom bar: Menu / Order / Reserve / Call. Hidden on md+ (the
 * header carries these) and while a drawer is open.
 */
export function StickyActionBar() {
  const { ordering, reservations } = siteConfig;

  const actions: Action[] = [
    { href: "/menu", label: ui.nav.menu, icon: UtensilsCrossed },
    ordering.enabled
      ? { href: "/menu", label: ui.nav.order, icon: MessageCircle, highlight: true }
      : { href: directionsHref(), label: ui.nav.directions, icon: MapPin, external: true },
    reservations.enabled
      ? { href: "/reserve", label: ui.nav.reserve, icon: CalendarDays, highlight: !ordering.enabled }
      : { href: directionsHref(), label: ui.nav.directions, icon: MapPin, external: true },
    { href: telHref(), label: ui.cta.call, icon: Phone, external: true },
  ];

  return (
    <nav
      aria-label={ui.nav.quickActions}
      data-hide-when-drawer
      data-print-hide
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <ul className="grid grid-cols-4">
        {actions.map(({ href, label, icon: Icon, external, highlight }, index) => {
          const classes = cn(
            "flex h-16 flex-col items-center justify-center gap-1 text-caption font-semibold transition-colors",
            highlight ? "bg-primary text-on-primary" : "text-text active:bg-text/5",
          );
          const content = (
            <>
              <Icon className="size-5" aria-hidden />
              {label}
            </>
          );
          return (
            <li key={index}>
              {external ? (
                <a
                  href={href}
                  className={classes}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {content}
                </a>
              ) : (
                <Link href={href} className={classes}>
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
