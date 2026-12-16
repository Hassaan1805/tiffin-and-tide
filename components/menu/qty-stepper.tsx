"use client";

import { Minus, Plus } from "lucide-react";

import { cn } from "@/lib/cn";

/** − 2 + with 48px buttons. Going below 1 calls onChange(0), which removes the line. */
export function QtyStepper({
  value,
  onChange,
  label,
  min = 0,
  className,
}: {
  value: number;
  onChange: (qty: number) => void;
  /** Item name, for the button labels. */
  label: string;
  min?: number;
  className?: string;
}) {
  const btn =
    "inline-flex size-12 items-center justify-center text-text transition-colors hover:bg-text/5 disabled:opacity-40";
  return (
    <div className={cn("inline-flex items-center rounded-md border-[1.5px] border-text", className)}>
      <button
        type="button"
        className={btn}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={value === 1 && min === 0 ? `Remove ${label}` : `One less ${label}`}
      >
        <Minus className="size-4" aria-hidden />
      </button>
      <span className="min-w-6 text-center font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= 50} aria-label={`One more ${label}`}>
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}
