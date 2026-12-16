"use client";

import { Plus } from "lucide-react";
import Image from "next/image";

import { useCart } from "@/components/menu/cart-context";
import { QtyStepper } from "@/components/menu/qty-stepper";
import { Badge, TagBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BLUR_PLACEHOLDER } from "@/components/ui/photo";
import { Price } from "@/components/ui/price";
import { VegMark } from "@/components/ui/veg-mark";
import { lineKey, makeLine } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { t } from "@/lib/i18n";
import { displayPrice, isCustomizable } from "@/lib/menu-utils";
import { ui } from "@/lib/ui";
import type { MenuItem } from "@/types/menu";

function OrderControl({ item, onCustomize }: { item: MenuItem; onCustomize: (item: MenuItem) => void }) {
  const cart = useCart();
  const name = t(item.name);

  if (isCustomizable(item)) {
    const inOrder = cart.qtyForItem(item.id);
    return (
      <div className="flex flex-col items-end gap-1">
        <Button variant="secondary" size="md" className="px-4" onClick={() => onCustomize(item)} aria-label={`Add ${name}, choose options`}>
          <Plus className="size-4" aria-hidden />
          Add
        </Button>
        {inOrder > 0 && <span className="text-caption font-medium text-success">{inOrder} in order</span>}
      </div>
    );
  }

  const key = lineKey(item.id, undefined, []);
  const qty = cart.qtyForKey(key);
  if (qty > 0) return <QtyStepper value={qty} onChange={(n) => cart.setQty(key, n)} label={name} />;
  return (
    <Button variant="secondary" className="px-4" onClick={() => cart.add(makeLine(item, undefined, [], 1))} aria-label={`Add ${name} to order`}>
      <Plus className="size-4" aria-hidden />
      Add
    </Button>
  );
}

/** Editorial menu row: diet mark, name ··· price, description, tags, variants, optional thumbnail. */
export function MenuItemRow({
  item,
  showImage,
  ordering,
  onCustomize,
}: {
  item: MenuItem;
  showImage: boolean;
  ordering: boolean;
  onCustomize: (item: MenuItem) => void;
}) {
  const name = t(item.name);
  const soldOut = !item.available;
  const hasBadges = soldOut || Boolean(item.tags?.length);
  const canOrder = ordering && !soldOut;

  return (
    <li
      id={`item-${item.id}`}
      className="menu-item scroll-mt-36 rounded-md py-5 transition-colors duration-700 lg:scroll-mt-40"
    >
      <div className={cn("flex gap-4", soldOut && "opacity-60")}>
        <VegMark diet={item.diet} size={16} className="mt-1" />

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-3">
            <h3 className="text-h4">{name}</h3>
            <span className="mb-1 hidden flex-1 border-b border-dotted border-input-border min-[360px]:block" aria-hidden />
            <Price label={displayPrice(item)} className="ml-auto" />
          </div>

          {item.diet === "egg" && <p className="text-caption font-medium text-nonveg">{ui.diet.egg}</p>}
          <p className="mt-1 text-small text-muted">{t(item.description)}</p>

          {item.variants && item.variants.length > 1 && (
            <p className="mt-1.5 text-caption text-muted tabular-nums">
              {item.variants.map((v) => `${t(v.label)} ${formatPrice(v.price)}`).join(" · ")}
            </p>
          )}

          {soldOut && item.availabilityNote && <p className="mt-1.5 text-caption text-muted">{t(item.availabilityNote)}</p>}
        </div>

        {showImage && item.image && (
          <div className="relative size-20 shrink-0 overflow-hidden rounded-md bg-surface-2 sm:size-24" data-print-hide>
            <Image
              src={item.image.src}
              alt={t(item.image.alt)}
              fill
              sizes="96px"
              placeholder="blur"
              blurDataURL={BLUR_PLACEHOLDER}
              className="object-cover"
            />
          </div>
        )}
      </div>

      {/* Tags on the left, the order control on the right: one line instead of two. */}
      {(hasBadges || canOrder) && (
        <div className="mt-3 flex items-end justify-between gap-3 pl-8">
          <div className={cn("flex flex-wrap gap-1.5", soldOut && "opacity-60")}>
            {soldOut && <Badge tone="neutral">Sold out today</Badge>}
            {item.tags?.map((tag) => <TagBadge key={tag} tag={tag} />)}
          </div>
          {canOrder && (
            <div className="shrink-0" data-print-hide>
              <OrderControl item={item} onCustomize={onCustomize} />
            </div>
          )}
        </div>
      )}
    </li>
  );
}
