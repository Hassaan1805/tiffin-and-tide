import Image from "next/image";

import { cn } from "@/lib/cn";
import { t } from "@/lib/i18n";
import type { ImageAsset } from "@/types/site";

/** A warm, flat placeholder shown while the photo loads (no layout shift: the frame has a fixed ratio). */
export const BLUR_PLACEHOLDER =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8'><rect width='8' height='8' fill='#D9C7B0'/></svg>",
  );

interface PhotoProps {
  image: ImageAsset;
  /** Required: tells the browser which width to download, e.g. "(min-width: 1024px) 50vw, 100vw". */
  sizes: string;
  /** Tailwind aspect class for the frame, e.g. "aspect-[4/5]". Leave out when the parent sets the size. */
  aspect?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** Override the configured alt, or "" for purely decorative use. */
  alt?: string;
}

/** next/image in a fixed-ratio frame: cropped to fit, lazy by default, blur placeholder. */
export function Photo({ image, sizes, aspect, priority = false, className, imgClassName, alt }: PhotoProps) {
  return (
    <div className={cn("relative overflow-hidden bg-surface-2", aspect, className)}>
      <Image
        src={image.src}
        alt={alt ?? t(image.alt)}
        fill
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        blurDataURL={BLUR_PLACEHOLDER}
        className={cn("object-cover", imgClassName)}
      />
    </div>
  );
}
