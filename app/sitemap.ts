import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { hasUpcomingEvents } from "@/lib/events";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.seo.siteUrl;
  const now = new Date();
  const pages: { path: string; priority: number; freq: "daily" | "weekly" | "monthly" | "yearly" }[] = [
    { path: "", priority: 1, freq: "weekly" },
    { path: "/menu", priority: 0.9, freq: "weekly" },
    ...(siteConfig.reservations.enabled ? [{ path: "/reserve", priority: 0.8, freq: "monthly" as const }] : []),
    { path: "/about", priority: 0.6, freq: "monthly" },
    ...(hasUpcomingEvents(now) ? [{ path: "/events", priority: 0.7, freq: "weekly" as const }] : []),
    { path: "/gallery", priority: 0.5, freq: "monthly" },
    { path: "/contact", priority: 0.8, freq: "monthly" },
    ...(siteConfig.legal.isPlaceholder
      ? []
      : [
          { path: "/privacy", priority: 0.2, freq: "yearly" as const },
          { path: "/terms", priority: 0.2, freq: "yearly" as const },
        ]),
  ];
  return pages.map((p) => ({ url: `${base}${p.path}`, lastModified: now, changeFrequency: p.freq, priority: p.priority }));
}
