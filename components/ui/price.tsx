import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";

/** Always Inter with tabular figures, so prices line up in columns. */
export function Price({ amount, label, className }: { amount?: number; label?: string; className?: string }) {
  return (
    <span className={cn("font-sans font-semibold tabular-nums whitespace-nowrap", className)}>
      {label ?? (amount !== undefined ? formatPrice(amount) : null)}
    </span>
  );
}
