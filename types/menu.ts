/**
 * Menu data schema.
 * Do NOT edit per client. Edit data/menu.ts instead.
 */
import type { ImageAsset, Text } from "./site";

/** FSSAI marking. "egg" shows the non-veg symbol with a "Contains egg" label. */
export type Diet = "veg" | "nonveg" | "egg";

export type MenuTag = "bestseller" | "new" | "spicy" | "vegan" | "gluten-free";

/** A size or type choice. Exactly one variant is picked. Its price replaces the item price. */
export interface MenuVariant {
  id: string;
  label: Text;
  price: number;
}

/** An optional extra. Any number can be picked. Its price is added. */
export interface MenuAddOn {
  id: string;
  label: Text;
  price: number;
}

export interface MenuItem {
  /** Unique across the whole menu, kebab-case. Used in carts and links. Never reuse an old id. */
  id: string;
  name: Text;
  /** One or two short sensory lines. */
  description: Text;
  /** Price in whole rupees. With variants, set this to the cheapest variant. */
  price: number;
  diet: Diet;
  tags?: MenuTag[];
  image?: ImageAsset;
  variants?: MenuVariant[];
  addOns?: MenuAddOn[];
  /** false shows "Sold out today" and disables ordering. */
  available: boolean;
  /** Shown when unavailable, e.g. "Back in April". */
  availabilityNote?: Text;
}

export interface MenuCategory {
  /** Unique, kebab-case. Used as the anchor on /menu (e.g. /menu#cold-brews). */
  id: string;
  name: Text;
  description?: Text;
  items: MenuItem[];
}

export interface Menu {
  /** Shown on the menu page, e.g. "Updated December 2026". */
  updatedLabel: Text;
  categories: MenuCategory[];
}
