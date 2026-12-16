import { Flame } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
import { ui } from "@/lib/ui";
import type { MenuTag } from "@/types/menu";

const base = "inline-flex h-6 items-center gap-1 rounded-sm px-2 text-caption font-semibold uppercase";

const tones = {
  /* Dark text on the accent fill; every preset's inverse colour passes on its accent. */
  accent: "bg-accent text-inverse",
  primary: "bg-primary text-on-primary",
  error: "border border-error text-error",
  success: "border border-success text-success",
  neutral: "border border-border text-muted",
} as const;

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
}) {
  return <span className={cn(base, tones[tone], className)}>{children}</span>;
}

const tagTone: Record<MenuTag, keyof typeof tones> = {
  bestseller: "accent",
  new: "primary",
  spicy: "error",
  vegan: "success",
  "gluten-free": "success",
};

/** Menu tag badge. Spicy gets a flame icon so colour isn't the only signal. */
export function TagBadge({ tag, className }: { tag: MenuTag; className?: string }) {
  return (
    <Badge tone={tagTone[tag]} className={className}>
      {tag === "spicy" && <Flame className="size-3" aria-hidden />}
      {ui.tags[tag]}
    </Badge>
  );
}
