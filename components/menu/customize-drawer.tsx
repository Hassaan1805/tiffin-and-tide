"use client";

import { useState } from "react";

import { useCart } from "@/components/menu/cart-context";
import { QtyStepper } from "@/components/menu/qty-stepper";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { makeLine } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { t } from "@/lib/i18n";
import type { MenuItem } from "@/types/menu";

const optionRow =
  "flex min-h-12 cursor-pointer items-center gap-3 rounded-sm border-[1.5px] border-border px-4 py-2 transition-colors " +
  "has-[:checked]:border-text has-[:checked]:bg-text/5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-text";

function CustomizeForm({ item, onDone }: { item: MenuItem; onDone: () => void }) {
  const cart = useCart();
  const [variantId, setVariantId] = useState(item.variants?.[0]?.id);
  const [addOnIds, setAddOnIds] = useState<string[]>([]);
  const [qty, setQty] = useState(1);
  const line = makeLine(item, variantId, addOnIds, qty);

  const toggleAddOn = (id: string) =>
    setAddOnIds((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));

  return (
    <form
      id="customize-form"
      className="flex flex-col gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        cart.add(line);
        onDone();
      }}
    >
      <p className="text-small text-muted">{t(item.description)}</p>

      {item.variants && item.variants.length > 0 && (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-small font-semibold">Size</legend>
          {item.variants.map((v, i) => (
            <label key={v.id} className={optionRow}>
              <input
                type="radio"
                name="variant"
                value={v.id}
                checked={variantId === v.id}
                onChange={() => setVariantId(v.id)}
                className="size-5 accent-primary focus-visible:outline-none"
                data-autofocus={i === 0 ? true : undefined}
              />
              <span className="flex-1">{t(v.label)}</span>
              <span className="font-semibold tabular-nums">{formatPrice(v.price)}</span>
            </label>
          ))}
        </fieldset>
      )}

      {item.addOns && item.addOns.length > 0 && (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-small font-semibold">Extras (optional)</legend>
          {item.addOns.map((a) => (
            <label key={a.id} className={optionRow}>
              <input
                type="checkbox"
                checked={addOnIds.includes(a.id)}
                onChange={() => toggleAddOn(a.id)}
                className="size-5 accent-primary focus-visible:outline-none"
              />
              <span className="flex-1">{t(a.label)}</span>
              <span className="text-muted tabular-nums">+{formatPrice(a.price)}</span>
            </label>
          ))}
        </fieldset>
      )}

      <div className="flex items-center justify-between gap-4">
        <span className="text-small font-semibold">Quantity</span>
        <QtyStepper value={qty} onChange={setQty} min={1} label={t(item.name)} />
      </div>

      <p className="flex justify-between border-t border-border pt-4 font-semibold" aria-live="polite">
        <span>Total</span>
        <span className="tabular-nums">{formatPrice(line.unitPrice * qty)}</span>
      </p>
    </form>
  );
}

/** Bottom sheet for items with sizes or extras. */
export function CustomizeDrawer({ item, onClose }: { item: MenuItem | null; onClose: () => void }) {
  return (
    <Drawer
      open={item !== null}
      onClose={onClose}
      title={item ? t(item.name) : ""}
      footer={item && <CustomizeFooter item={item} />}
    >
      {item && <CustomizeForm key={item.id} item={item} onDone={onClose} />}
    </Drawer>
  );
}

function CustomizeFooter({ item }: { item: MenuItem }) {
  return (
    <Button type="submit" form="customize-form" fullWidth size="lg">
      Add to order
      <span className="sr-only">: {t(item.name)}</span>
    </Button>
  );
}
