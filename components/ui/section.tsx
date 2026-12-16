import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const tones = {
  default: "bg-bg text-text",
  alt: "bg-surface-2 text-text",
  inverse: "bg-inverse text-on-inverse",
} as const;

const spacings = {
  default: "py-16 md:py-24",
  lg: "py-20 md:py-32",
  sm: "py-12 md:py-16",
  none: "",
} as const;

export type SectionTone = keyof typeof tones;

type SectionProps = ComponentProps<"section"> & {
  tone?: SectionTone;
  spacing?: keyof typeof spacings;
};

/**
 * A page band. tone="inverse" re-scopes the colour tokens (globals.css), so
 * text, muted text, borders, eyebrows and focus rings stay readable inside it.
 */
export function Section({ tone = "default", spacing = "default", className, ...props }: SectionProps) {
  return <section data-tone={tone} className={cn(tones[tone], spacings[spacing], className)} {...props} />;
}
