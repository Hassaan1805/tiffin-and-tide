import { siteConfig } from "@/config/site";
import type { CafeEvent } from "@/types/site";

/** Events that haven't ended yet, soonest first. Empty when events are disabled. */
export function getUpcomingEvents(now: Date = new Date()): CafeEvent[] {
  const { enabled, items } = siteConfig.events;
  if (!enabled) return [];
  return items
    .filter((e) => new Date(e.end ?? e.start).getTime() >= now.getTime())
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
}

export function hasUpcomingEvents(now: Date = new Date()): boolean {
  return getUpcomingEvents(now).length > 0;
}
