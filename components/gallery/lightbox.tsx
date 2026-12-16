"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

import { BLUR_PLACEHOLDER } from "@/components/ui/photo";
import { ui } from "@/lib/ui";

export interface LightboxImage {
  src: string;
  alt: string;
}

/**
 * Full-screen photo viewer. ← / → step through, Esc closes, focus is trapped
 * inside and returned to the thumbnail that opened it.
 */
export function Lightbox({
  images,
  index,
  onIndexChange,
  onClose,
}: {
  images: LightboxImage[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const latest = useRef({ index, onIndexChange, onClose, count: images.length });

  useEffect(() => {
    latest.current = { index, onIndexChange, onClose, count: images.length };
  });

  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    const body = document.body;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";
    body.dataset.drawerOpen = "true";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      const { index: i, onIndexChange: go, onClose: close, count } = latest.current;
      if (event.key === "Escape") close();
      else if (event.key === "ArrowRight") go((i + 1) % count);
      else if (event.key === "ArrowLeft") go((i - 1 + count) % count);
      else if (event.key === "Tab" && dialogRef.current) {
        const buttons = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button"));
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      body.style.overflow = previousOverflow;
      delete body.dataset.drawerOpen;
      trigger?.focus();
    };
  }, []);

  const image = images[index];
  const count = images.length;
  const navButton =
    "inline-flex size-12 items-center justify-center rounded-full bg-on-inverse/10 text-on-inverse transition-colors hover:bg-on-inverse/20";

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${count}`}
      data-tone="inverse"
      className="fixed inset-0 z-50 flex flex-col bg-inverse/95 text-on-inverse"
    >
      <div className="flex items-center justify-between p-3">
        <p className="px-2 text-caption text-muted tabular-nums" aria-live="polite">
          {index + 1} / {count}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className={navButton} aria-label={ui.nav.close}>
          <X className="size-5" aria-hidden />
        </button>
      </div>

      <div className="relative flex-1" onClick={onClose}>
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          blurDataURL={BLUR_PLACEHOLDER}
          className="object-contain px-2 md:px-20"
          onClick={(e) => e.stopPropagation()}
        />
      </div>

      <div className="flex items-center justify-between gap-4 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={() => onIndexChange((index - 1 + count) % count)}
          className={navButton}
          aria-label="Previous photo"
        >
          <ChevronLeft className="size-6" aria-hidden />
        </button>
        <p className="line-clamp-2 max-w-[60ch] text-center text-small">{image.alt}</p>
        <button
          type="button"
          onClick={() => onIndexChange((index + 1) % count)}
          className={navButton}
          aria-label="Next photo"
        >
          <ChevronRight className="size-6" aria-hidden />
        </button>
      </div>
    </div>,
    document.body,
  );
}
