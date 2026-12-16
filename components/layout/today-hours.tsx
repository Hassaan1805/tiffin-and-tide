"use client";

import { useEffect, useState } from "react";

import { getTodayHoursLabel } from "@/lib/hours";
import type { HoursConfig } from "@/types/site";

/** Today's hours in the cafe's timezone, e.g. "8 am – 11 pm". Rendered in the browser to stay current. */
export function TodayHours({ hours, className }: { hours: HoursConfig; className?: string }) {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    setLabel(getTodayHoursLabel(hours));
  }, [hours]);

  return (
    <span className={className} suppressHydrationWarning>
      {label ?? " "}
    </span>
  );
}
