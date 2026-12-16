import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/** The wordmark from config: an image logo, or the name set in the display font. */
export function Logo({ className, tone = "default" }: { className?: string; tone?: "default" | "inverse" }) {
  const { logo, name } = siteConfig.brand;

  return (
    <Link
      href="/"
      className={cn("inline-flex min-h-12 shrink-0 flex-col justify-center rounded-sm", className)}
      aria-label={`${name}, home`}
    >
      {logo.type === "image" ? (
        <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="h-9 w-auto md:h-11" priority />
      ) : (
        <>
          <span
            className={cn(
              "font-display text-[1.375rem] leading-none font-semibold tracking-[-0.01em] md:text-[1.625rem]",
              tone === "inverse" ? "text-on-inverse" : "text-text",
            )}
            style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}
          >
            {logo.text}
          </span>
          {logo.subtext && (
            <span className="mt-1 text-[0.6875rem] leading-none font-medium tracking-[0.16em] text-muted uppercase">
              {logo.subtext}
            </span>
          )}
        </>
      )}
    </Link>
  );
}
