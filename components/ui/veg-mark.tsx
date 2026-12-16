import { cn } from "@/lib/cn";
import { ui } from "@/lib/ui";
import type { Diet } from "@/types/menu";

/**
 * FSSAI diet symbol: a square with a filled circle (veg) or a filled
 * triangle (non-veg and egg). The shape differs as well as the colour.
 */
export function VegMark({ diet, size = 14, className }: { diet: Diet; size?: number; className?: string }) {
  const isVeg = diet === "veg";
  return (
    <span className={cn("inline-flex shrink-0", isVeg ? "text-veg" : "text-nonveg", className)}>
      <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden focusable="false">
        <rect x="0.75" y="0.75" width="12.5" height="12.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        {isVeg ? <circle cx="7" cy="7" r="3.25" fill="currentColor" /> : <path d="M7 3.4 L10.6 10 H3.4 Z" fill="currentColor" />}
      </svg>
      <span className="sr-only">{ui.diet[diet]}</span>
    </span>
  );
}
