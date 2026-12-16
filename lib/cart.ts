/* Cart line helpers. Pure, safe for client components. */
import { t } from "@/lib/i18n";
import type { OrderLine } from "@/lib/whatsapp";
import type { MenuCategory, MenuItem } from "@/types/menu";

export interface CartLine extends OrderLine {
  variantId?: string;
  addOnIds: string[];
}

export function lineKey(itemId: string, variantId: string | undefined, addOnIds: string[]): string {
  return `${itemId}|${variantId ?? ""}|${[...addOnIds].sort().join(",")}`;
}

/** Builds a line from current menu data, so names and prices are never stale. */
export function makeLine(item: MenuItem, variantId: string | undefined, addOnIds: string[], qty: number): CartLine {
  const variant = item.variants?.find((v) => v.id === variantId) ?? item.variants?.[0];
  const addOns = (item.addOns ?? []).filter((a) => addOnIds.includes(a.id));
  const unitPrice = (variant?.price ?? item.price) + addOns.reduce((sum, a) => sum + a.price, 0);
  return {
    key: lineKey(item.id, variant?.id, addOns.map((a) => a.id)),
    itemId: item.id,
    name: t(item.name),
    variantId: variant?.id,
    variantLabel: variant ? t(variant.label) : undefined,
    addOnIds: addOns.map((a) => a.id),
    addOnLabels: addOns.map((a) => t(a.label)),
    unitPrice,
    qty,
  };
}

/**
 * Re-checks saved lines against today's menu: drops removed or sold-out
 * items and refreshes names and prices.
 */
export function reconcileLines(saved: unknown, categories: MenuCategory[]): CartLine[] {
  if (!Array.isArray(saved)) return [];
  const items = new Map(categories.flatMap((c) => c.items).map((i) => [i.id, i]));
  const lines: CartLine[] = [];
  for (const raw of saved) {
    if (!raw || typeof raw !== "object") continue;
    const { itemId, variantId, addOnIds, qty } = raw as Partial<CartLine>;
    const item = itemId ? items.get(itemId) : undefined;
    if (!item || !item.available || typeof qty !== "number" || qty < 1) continue;
    lines.push(makeLine(item, variantId, Array.isArray(addOnIds) ? addOnIds : [], Math.min(qty, 50)));
  }
  return lines;
}
