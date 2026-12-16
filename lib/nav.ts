import { hasUpcomingEvents } from "@/lib/events";
import { ui } from "@/lib/ui";

export interface NavItem {
  href: string;
  label: string;
}

/** Main navigation. Events appears only while there is an upcoming event. */
export function getNavItems(): NavItem[] {
  const items: NavItem[] = [
    { href: "/menu", label: ui.nav.menu },
    { href: "/about", label: ui.nav.about },
  ];
  if (hasUpcomingEvents()) items.push({ href: "/events", label: ui.nav.events });
  items.push({ href: "/gallery", label: ui.nav.gallery }, { href: "/contact", label: ui.nav.contact });
  return items;
}
