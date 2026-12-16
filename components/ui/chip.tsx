import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

/** Toggle chip for filters. 44px tall with a 4px gap, so each hit area is 48px. */
export function Chip({
  pressed,
  className,
  children,
  ...props
}: Omit<ComponentProps<"button">, "type"> & { pressed: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border-[1.5px] px-4 text-small font-medium",
        "transition-[background-color,border-color,color] duration-150 ease-snap",
        pressed ? "border-text bg-text text-bg" : "border-input-border bg-surface text-text hover:border-text",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
