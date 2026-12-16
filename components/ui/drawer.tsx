"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/cn";
import { ui } from "@/lib/ui";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const noopSubscribe = () => () => {};
/** true in the browser, false during SSR, with no hydration mismatch. */
function useIsClient(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** "bottom" slides up (order summary); "right" slides in (mobile nav). */
  side?: "bottom" | "right";
  footer?: ReactNode;
  children: ReactNode;
}

/**
 * Accessible drawer: role="dialog", focus moves in and is trapped, Esc and the
 * backdrop close it, focus returns to the trigger, and the page behind stops
 * scrolling. While open, body[data-drawer-open] hides floating buttons.
 * Put data-autofocus on the element that should receive focus first.
 */
export function Drawer({ open, onClose, title, side = "bottom", footer, children }: DrawerProps) {
  const isClient = useIsClient();
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const trigger = document.activeElement as HTMLElement | null;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";
    body.dataset.drawerOpen = "true";

    const frame = requestAnimationFrame(() => {
      const panel = panelRef.current;
      const target =
        panel?.querySelector<HTMLElement>("[data-autofocus]") ?? panel?.querySelector<HTMLElement>(FOCUSABLE);
      target?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      body.style.overflow = previousOverflow;
      delete body.dataset.drawerOpen;
      trigger?.focus();
    };
  }, [open]);

  if (!isClient) return null;

  const fromRight = side === "right";

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50" data-print-hide>
          <motion.div
            className="absolute inset-0 bg-inverse/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => onCloseRef.current()}
            aria-hidden
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={cn(
              "absolute flex flex-col bg-bg text-text shadow-lg",
              fromRight
                ? "inset-y-0 right-0 w-[min(24rem,calc(100vw-3rem))]"
                : "inset-x-0 bottom-0 max-h-[90dvh] rounded-t-lg md:inset-x-auto md:right-6 md:bottom-6 md:w-[28rem] md:rounded-lg",
            )}
            initial={fromRight ? { x: "100%" } : { y: "100%" }}
            animate={fromRight ? { x: 0 } : { y: 0 }}
            exit={fromRight ? { x: "100%" } : { y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
          >
            <div className="flex items-center justify-between gap-4 border-b border-border py-2 pr-2 pl-5">
              <h2 id={titleId} className="text-h4">
                {title}
              </h2>
              <button
                type="button"
                onClick={() => onCloseRef.current()}
                className="inline-flex size-12 items-center justify-center rounded-md text-muted transition-colors hover:bg-text/5 hover:text-text"
                aria-label={ui.nav.close}
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">{children}</div>
            {footer && (
              <div className="border-t border-border px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">{footer}</div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
