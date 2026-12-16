"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/cn";
import { getOpenStatus, type OpenStatus as Status } from "@/lib/hours";
import { ui } from "@/lib/ui";
import type { HoursConfig } from "@/types/site";

const toneClass: Record<Status["state"], string> = {
  open: "bg-success/10 text-success",
  "closing-soon": "bg-accent/25 text-text",
  closed: "bg-error/10 text-error",
};

const dotClass: Record<Status["state"], string> = {
  open: "bg-success motion-safe:animate-[pulse_2s_ease-in-out_infinite]",
  "closing-soon": "bg-accent",
  closed: "bg-error",
};

const compactLabel: Record<Status["state"], string> = {
  open: ui.status.open,
  "closing-soon": ui.status.closingSoon,
  closed: ui.status.closed,
};

/**
 * "Open · closes 11 pm" pill. Computed in the browser (in the cafe's
 * timezone) and refreshed every minute, so static pages never show a stale
 * status and the server clock can't cause a hydration mismatch.
 */
export function OpenStatus({
  hours,
  compact = false,
  className,
}: {
  hours: HoursConfig;
  compact?: boolean;
  className?: string;
}) {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const update = () => setStatus(getOpenStatus(hours));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, [hours]);

  const base = "inline-flex h-8 items-center gap-2 rounded-full px-3 text-caption font-semibold whitespace-nowrap";

  if (!status) {
    // Reserve the space so nothing shifts when the status arrives.
    return (
      <span className={cn(base, "invisible", className)} aria-hidden>
        <span className="size-1.5" />
        {compact ? ui.status.closed : "Open · closes 11 pm"}
      </span>
    );
  }

  return (
    <span className={cn(base, toneClass[status.state], className)}>
      <span className={cn("size-1.5 rounded-full", dotClass[status.state])} aria-hidden />
      {compact ? compactLabel[status.state] : status.label}
    </span>
  );
}
