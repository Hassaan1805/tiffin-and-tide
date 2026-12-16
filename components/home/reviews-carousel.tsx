"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/cn";

export interface ReviewCard {
  name: string;
  text: string;
  rating: number;
  source: string;
  date?: string;
}

function formatReviewDate(date?: string) {
  if (!date) return null;
  const [y, m] = date.split("-").map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, 1)).toLocaleDateString("en-IN", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Scroll-snap carousel. It never auto-advances. Swipe, the arrow buttons, or
 * keyboard scrolling (the track is focusable) move it.
 */
export function ReviewsCarousel({ reviews }: { reviews: ReviewCard[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const trackId = useId();
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    updateEdges();
    const el = trackRef.current;
    el?.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      el?.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges]);

  const scrollByCard = (direction: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * (card.clientWidth + 16), behavior: reduce ? "auto" : "smooth" });
  };

  const arrow =
    "inline-flex size-12 items-center justify-center rounded-full border-[1.5px] border-text text-text transition-[opacity,background-color] hover:bg-text/5 disabled:opacity-30";

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Reviews">
      <ul
        ref={trackRef}
        id={trackId}
        tabIndex={0}
        aria-label="Reviews, scroll sideways for more"
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r, i) => (
          <li
            key={i}
            className="flex w-[85%] shrink-0 snap-start flex-col justify-between gap-6 rounded-lg bg-surface p-6 shadow-sm sm:w-[60%] md:p-8 lg:w-[calc((100%-2rem)/3)]"
          >
            <blockquote className="font-display text-[1.25rem] leading-snug italic" style={{ fontVariationSettings: '"SOFT" 100' }}>
              “{r.text}”
            </blockquote>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-small font-semibold">{r.name}</p>
                <p className="text-caption text-muted">
                  {r.source}
                  {r.date && ` · ${formatReviewDate(r.date)}`}
                </p>
              </div>
              <p className="flex gap-0.5 text-accent" aria-label={`Rated ${r.rating} out of 5`}>
                {Array.from({ length: 5 }, (_, s) => (
                  <Star
                    key={s}
                    className={cn("size-4", s < r.rating ? "fill-current" : "fill-transparent text-border")}
                    aria-hidden
                  />
                ))}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex justify-end gap-2">
        <button type="button" className={arrow} onClick={() => scrollByCard(-1)} disabled={edges.start} aria-controls={trackId} aria-label="Previous reviews">
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button type="button" className={arrow} onClick={() => scrollByCard(1)} disabled={edges.end} aria-controls={trackId} aria-label="Next reviews">
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
