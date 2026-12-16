/* Server-side menu access and the content integrity check. */
import { siteConfig } from "@/config/site";
import { menu } from "@/data/menu";
import type { MenuCategory, MenuItem } from "@/types/menu";

export { formatPrice } from "@/lib/format";
export { displayPrice } from "@/lib/menu-utils";

export function getAllItems(): MenuItem[] {
  return menu.categories.flatMap((c) => c.items);
}

export function getItemById(id: string): MenuItem | undefined {
  return getAllItems().find((item) => item.id === id);
}

export function getCategoryById(id: string): MenuCategory | undefined {
  return menu.categories.find((c) => c.id === id);
}

/**
 * Returns a list of problems (empty when all is well). The root layout calls
 * this and fails the build if anything is listed, so a typo in config or
 * menu never reaches production.
 */
export function validateContent(): string[] {
  const problems: string[] = [];
  const seenItems = new Set<string>();
  const seenCategories = new Set<string>();

  for (const category of menu.categories) {
    if (seenCategories.has(category.id)) problems.push(`Duplicate category id "${category.id}"`);
    seenCategories.add(category.id);

    for (const item of category.items) {
      if (seenItems.has(item.id)) problems.push(`Duplicate menu item id "${item.id}"`);
      seenItems.add(item.id);
      if (!Number.isInteger(item.price) || item.price <= 0) problems.push(`"${item.id}" has an invalid price`);
      if (item.variants?.length) {
        const min = Math.min(...item.variants.map((v) => v.price));
        if (item.price !== min) problems.push(`"${item.id}": price should equal its cheapest variant (${min})`);
      }
    }
  }

  for (const id of siteConfig.home.signature.itemIds) {
    if (!seenItems.has(id)) problems.push(`home.signature.itemIds: no menu item "${id}"`);
    else if (!getItemById(id)?.image) problems.push(`Signature item "${id}" needs an image`);
  }
  for (const id of siteConfig.home.menuPreview.categoryIds) {
    if (!seenCategories.has(id)) problems.push(`home.menuPreview.categoryIds: no category "${id}"`);
  }

  const { whatsapp, phone, fssaiNumber } = siteConfig.contact;
  if (!/^\d{11,15}$/.test(whatsapp)) problems.push("contact.whatsapp must be digits only, with country code");
  if (!/^\+\d{11,15}$/.test(phone)) problems.push("contact.phone must be in +91XXXXXXXXXX format");
  if (!/^\d{14}$/.test(fssaiNumber)) problems.push("contact.fssaiNumber must be 14 digits");

  const { reservations } = siteConfig;
  if (reservations.minPartySize < 1 || reservations.maxPartySize < reservations.minPartySize) {
    problems.push("reservations: check minPartySize and maxPartySize");
  }

  return problems;
}
