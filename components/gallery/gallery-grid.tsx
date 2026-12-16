"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import { Lightbox } from "@/components/gallery/lightbox";
import { Chip } from "@/components/ui/chip";
import { BLUR_PLACEHOLDER } from "@/components/ui/photo";
import { cn } from "@/lib/cn";
import type { GalleryCategory } from "@/types/site";

export interface GridImage {
  src: string;
  alt: string;
  category: GalleryCategory;
  span: "normal" | "wide" | "tall" | "large";
}

const spanClass: Record<GridImage["span"], string> = {
  normal: "",
  wide: "col-span-2",
  tall: "row-span-2",
  large: "col-span-2 row-span-2",
};

const spanSizes: Record<GridImage["span"], string> = {
  normal: "(min-width: 768px) 25vw, 50vw",
  wide: "(min-width: 768px) 50vw, 100vw",
  tall: "(min-width: 768px) 25vw, 50vw",
  large: "(min-width: 768px) 50vw, 100vw",
};

const categoryLabels: Record<GalleryCategory | "all", string> = {
  all: "All",
  food: "Food",
  interiors: "The space",
  events: "Events",
};

/** Editorial grid with mixed tile sizes; each tile opens the lightbox. */
export function GalleryGrid({ images, showFilters = false }: { images: GridImage[]; showFilters?: boolean }) {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [open, setOpen] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? images : images.filter((img) => img.category === filter)),
    [images, filter],
  );
  const categories = useMemo(
    () => ["all", ...new Set(images.map((i) => i.category))] as (GalleryCategory | "all")[],
    [images],
  );

  return (
    <>
      {showFilters && categories.length > 2 && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter photos">
          {categories.map((c) => (
            <Chip key={c} pressed={filter === c} onClick={() => setFilter(c)}>
              {categoryLabels[c]}
            </Chip>
          ))}
        </div>
      )}

      <ul className="grid grid-flow-dense auto-rows-[9.5rem] grid-cols-2 gap-2 sm:auto-rows-[12rem] md:auto-rows-[14rem] md:grid-cols-4 md:gap-3">
        {visible.map((img, i) => (
          <li key={img.src} className={spanClass[img.span]}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block size-full overflow-hidden rounded-md bg-surface-2"
              aria-label={`Open photo: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt=""
                fill
                sizes={spanSizes[img.span]}
                placeholder="blur"
                blurDataURL={BLUR_PLACEHOLDER}
                className={cn(
                  "object-cover transition-transform duration-[600ms] ease-soft",
                  "motion-safe:md:group-hover:scale-[1.04]",
                )}
              />
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <Lightbox
          images={visible.map(({ src, alt }) => ({ src, alt }))}
          index={open}
          onIndexChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
