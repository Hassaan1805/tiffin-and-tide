import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const variants = {
  /** Raised surface for hours, events, notes. */
  info: "rounded-md bg-surface p-6 shadow-sm",
  /** Bordered, flat. Use on surface-2 bands where shadows look muddy. */
  outline: "rounded-md border border-border p-6",
} as const;

type CardProps = ComponentProps<"div"> & { variant?: keyof typeof variants };

/** A card is either shadowed or bordered, never both (DESIGN.md §5). */
export function Card({ variant = "info", className, ...props }: CardProps) {
  return <div className={cn(variants[variant], className)} {...props} />;
}
