import { Fragment, type ReactNode } from "react";

import { cn } from "@/lib/cn";

/** Turns "Slow mornings, *strong* coffee." into text with <em>strong</em>. */
export function renderEmphasis(text: string): ReactNode {
  const parts = text.split(/\*(.+?)\*/g);
  return parts.map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>));
}

const titleSizes = {
  display: "text-display",
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
} as const;

interface HeadingProps {
  title: string;
  /** Semantic level. Keep exactly one h1 per page. */
  as?: "h1" | "h2" | "h3";
  /** Visual size, independent of the level. */
  size?: keyof typeof titleSizes;
  eyebrow?: string;
  lead?: string;
  align?: "start" | "center";
  id?: string;
  className?: string;
}

export function Heading({
  title,
  as: Tag = "h2",
  size = Tag === "h1" ? "h1" : Tag === "h3" ? "h3" : "h2",
  eyebrow,
  lead,
  align = "start",
  id,
  className,
}: HeadingProps) {
  const centered = align === "center";
  return (
    <div className={cn("flex flex-col gap-4", centered && "items-center text-center", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag id={id} className={cn(titleSizes[size], "max-w-[20ch]")}>
        {renderEmphasis(title)}
      </Tag>
      {lead && <p className={cn("max-w-[60ch] text-lead text-muted", centered && "mx-auto")}>{lead}</p>}
    </div>
  );
}
