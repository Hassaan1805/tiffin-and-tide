import type { ImageAsset, Text } from "@/types/site";

/**
 * Builds an ImageAsset from an Unsplash photo id (the part after "photo-").
 * Real client photos go in /public/images and are written as plain objects:
 * { src: "/images/hero.jpg", alt: "...", width: 2400, height: 1600 }.
 */
export function unsplash(id: string, alt: Text, width: number, height: number): ImageAsset {
  return {
    src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&h=${height}&q=80`,
    alt,
    width,
    height,
  };
}
