/* Pure menu helpers, safe for client components (no config or data imports). */
import { formatPrice } from "@/lib/format";
import { t } from "@/lib/i18n";
import type { MenuCategory, MenuItem, MenuTag } from "@/types/menu";
import type { Locale } from "@/types/site";

/** "₹260", or "from ₹260" when variants have different prices. */
export function displayPrice(item: MenuItem): string {
  if (!item.variants?.length) return formatPrice(item.price);
  const prices = item.variants.map((v) => v.price);
  const min = Math.min(...prices);
  return min === Math.max(...prices) ? formatPrice(min) : `from ${formatPrice(min)}`;
}

/** True when the item needs choices (size or extras) before it can be added. */
export function isCustomizable(item: MenuItem): boolean {
  return Boolean(item.variants?.length || item.addOns?.length);
}

export interface MenuFilters {
  query: string;
  vegOnly: boolean;
  tags: MenuTag[];
}

export const emptyFilters: MenuFilters = { query: "", vegOnly: false, tags: [] };

export function hasActiveFilters(f: MenuFilters): boolean {
  return f.query.trim() !== "" || f.vegOnly || f.tags.length > 0;
}

function normalise(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

export function itemMatches(item: MenuItem, filters: MenuFilters, locale: Locale = "en"): boolean {
  if (filters.vegOnly && item.diet !== "veg") return false;
  if (filters.tags.length && !filters.tags.every((tag) => item.tags?.includes(tag))) return false;
  const q = normalise(filters.query.trim());
  if (!q) return true;
  const haystack = normalise(`${t(item.name, locale)} ${t(item.description, locale)}`);
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

/** Categories with only their matching items. Empty categories are dropped. */
export function filterCategories(
  categories: MenuCategory[],
  filters: MenuFilters,
  locale: Locale = "en",
): MenuCategory[] {
  return categories
    .map((c) => ({ ...c, items: c.items.filter((item) => itemMatches(item, filters, locale)) }))
    .filter((c) => c.items.length > 0);
}
