"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Fade-and-rise on first scroll into view (DESIGN.md §6). For content below
 * the fold only, never the hero (it would delay LCP). Reduced-motion users
 * get the fade without the movement, via MotionProvider.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  /** Seconds. Stagger siblings by 0.06. */
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
