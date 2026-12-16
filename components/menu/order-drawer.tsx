"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleExclamationPoint, MessageCircle, ShoppingBag, Store, Trash } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { useCart } from "@/components/menu/cart-context";
import { QtyStepper } from "@/components/menu/qty-stepper";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { Field, Input, PhoneInput, Select, Textarea } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { formatTime, getOpenStatus, isPastTimeToday } from "@/lib/hours";
import { t } from "@/lib/i18n";
import { orderDetailsSchema, type OrderDetails, type OrderDetailsValues } from "@/lib/schemas";
import { buildOrderMessage, waLink, type OrderTotals } from "@/lib/whatsapp";
import type { HoursConfig, WhatsAppOrderingConfig } from "@/types/site";

interface OrderDrawerProps {
  open: boolean;
  onClose: () => void;
  ordering: WhatsAppOrderingConfig;
  hours: HoursConfig;
  whatsapp: string;
}

/** Can orders be sent right now? Checked when the drawer opens. */
function useOrderWindow(open: boolean, ordering: WhatsAppOrderingConfig, hours: HoursConfig) {
  const [message, setMessage] = useState<string | null>(null);
  useEffect(() => {
    if (!open) return;
    const status = getOpenStatus(hours);
    if (status.state === "closed") {
      setMessage(`We're closed right now${status.opensAt ? `. Orders open again at ${status.opensAt}` : ""}.`);
    } else if (isPastTimeToday(hours, ordering.cutoffTime)) {
      setMessage(`We've stopped taking orders for today (last orders at ${formatTime(ordering.cutoffTime)}).`);
    } else {
      setMessage(null);
    }
  }, [open, ordering.cutoffTime, hours]);
  return message;
}

export function OrderDrawer({ open, onClose, ordering, hours, whatsapp }: OrderDrawerProps) {
  const cart = useCart();
  const closedMessage = useOrderWindow(open, ordering, hours);
  const [sent, setSent] = useState(false);

  const types = [ordering.pickup.enabled && "pickup", ordering.delivery.enabled && "delivery"].filter(Boolean) as (
    | "pickup"
    | "delivery"
  )[];

  const form = useForm<OrderDetailsValues, unknown, OrderDetails>({
    resolver: zodResolver(orderDetailsSchema),
    defaultValues: { type: types[0], name: "", phone: "", area: "", address: "", notes: "" },
  });
  const { register, handleSubmit, control, formState } = form;
  const { errors } = formState;
  const type = useWatch({ control, name: "type" });
  const areaName = useWatch({ control, name: "area" });

  const area = ordering.delivery.areas.find((a) => t(a.name) === areaName);
  const totals: OrderTotals = useMemo(() => {
    const subtotal = cart.subtotal;
    const packaging = cart.count > 0 ? (ordering.packagingFee ?? 0) : 0;
    const free = ordering.delivery.freeAbove !== undefined && subtotal >= ordering.delivery.freeAbove;
    const delivery = type === "delivery" && area && !free ? area.fee : 0;
    return { subtotal, packaging, delivery, total: subtotal + packaging + delivery };
  }, [cart.subtotal, cart.count, ordering, type, area]);

  const minimum = type === "delivery" && area?.minimumOrder ? area.minimumOrder : ordering.minimumOrder;
  const belowMinimum = cart.subtotal < minimum;
  const canSend = cart.count > 0 && !belowMinimum && !closedMessage;

  const onSubmit = (values: OrderDetails) => {
    const message = buildOrderMessage({
      greeting: t(ordering.greeting),
      lines: cart.lines,
      totals,
      type: values.type,
      name: values.name,
      phone: values.phone,
      area: values.type === "delivery" ? values.area : undefined,
      address: values.address,
      notes: values.notes,
    });
    const href = waLink(whatsapp, message);
    const win = window.open(href, "_blank", "noopener,noreferrer");
    if (!win) window.location.href = href;
    setSent(true);
  };

  const footer = (
    <div className="flex flex-col gap-3">
      <dl className="flex flex-col gap-1 text-small">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="tabular-nums">{formatPrice(totals.subtotal)}</dd>
        </div>
        {totals.packaging > 0 && (
          <div className="flex justify-between">
            <dt className="text-muted">Packaging</dt>
            <dd className="tabular-nums">{formatPrice(totals.packaging)}</dd>
          </div>
        )}
        {type === "delivery" && (
          <div className="flex justify-between">
            <dt className="text-muted">Delivery</dt>
            <dd className="tabular-nums">{area ? (totals.delivery ? formatPrice(totals.delivery) : "Free") : "Choose area"}</dd>
          </div>
        )}
        <div className="mt-1 flex justify-between border-t border-border pt-2 text-body font-semibold">
          <dt>Total</dt>
          <dd className="tabular-nums">{formatPrice(totals.total)}</dd>
        </div>
      </dl>
      {belowMinimum && cart.count > 0 && (
        <p className="text-caption text-muted">
          Minimum order is {formatPrice(minimum)}. Add {formatPrice(minimum - cart.subtotal)} more to send.
        </p>
      )}
      <Button type="submit" form="order-form" variant="whatsapp" size="lg" fullWidth disabled={!canSend}>
        <MessageCircle className="size-5" aria-hidden />
        Send order on WhatsApp
      </Button>
    </div>
  );

  return (
    <Drawer open={open} onClose={onClose} title="Your order" footer={cart.count > 0 ? footer : undefined}>
      {cart.count === 0 ? (
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <ShoppingBag className="size-8 text-muted" aria-hidden />
          <p className="font-display text-h4">Nothing here yet</p>
          <p className="text-small text-muted">Tap “Add” on anything that looks good.</p>
          <Button variant="secondary" onClick={onClose} className="mt-2">
            Back to the menu
          </Button>
        </div>
      ) : (
        <form id="order-form" onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
          {closedMessage && (
            <p className="flex gap-2 rounded-md bg-error/10 p-3 text-small text-error" role="status">
              <CircleExclamationPoint className="mt-0.5 size-4 shrink-0" aria-hidden />
              {closedMessage}
            </p>
          )}
          {sent && (
            <p className="rounded-md bg-success/10 p-3 text-small text-success" role="status">
              WhatsApp should be open with your order. Hit send there, and we'll reply to confirm. Once we have, you can
              clear this order.
            </p>
          )}

          <ul className="flex flex-col divide-y divide-border">
            {cart.lines.map((line) => (
              <li key={line.key} className="flex items-center gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{line.name}</p>
                  {(line.variantLabel || line.addOnLabels.length > 0) && (
                    <p className="text-caption text-muted">{[line.variantLabel, ...line.addOnLabels].filter(Boolean).join(", ")}</p>
                  )}
                  <p className="text-caption text-muted tabular-nums">{formatPrice(line.unitPrice)} each</p>
                </div>
                <QtyStepper value={line.qty} onChange={(n) => cart.setQty(line.key, n)} label={line.name} />
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              cart.clear();
              setSent(false);
            }}
            className="inline-flex min-h-12 items-center gap-2 self-start text-small font-medium text-muted hover:text-text"
          >
            <Trash className="size-4" aria-hidden />
            Clear order
          </button>

          {types.length > 1 && (
            <fieldset>
              <legend className="mb-2 text-small font-semibold">Pickup or delivery?</legend>
              <div className="grid grid-cols-2 gap-2">
                {types.map((value) => (
                  <label
                    key={value}
                    className={cn(
                      "flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-sm border-[1.5px] border-border font-medium",
                      "has-[:checked]:border-text has-[:checked]:bg-text has-[:checked]:text-bg has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-text",
                    )}
                  >
                    <input type="radio" value={value} {...register("type")} className="sr-only" />
                    {value === "pickup" ? <Store className="size-4" aria-hidden /> : <ShoppingBag className="size-4" aria-hidden />}
                    {value === "pickup" ? "Pickup" : "Delivery"}
                  </label>
                ))}
              </div>
              <p className="mt-2 text-caption text-muted">
                {type === "pickup" ? t(ordering.pickup.note ?? "") : t(ordering.delivery.note ?? "")}
              </p>
            </fieldset>
          )}

          <Field id="order-name" label="Name" required error={errors.name?.message}>
            {(p) => <Input {...p} {...register("name")} autoComplete="name" />}
          </Field>
          <Field id="order-phone" label="Phone" required error={errors.phone?.message}>
            {(p) => <PhoneInput {...p} {...register("phone")} placeholder="98XXXXXXXX" />}
          </Field>

          {type === "delivery" && (
            <>
              <Field id="order-area" label="Area" required error={errors.area?.message}>
                {(p) => (
                  <Select {...p} {...register("area")}>
                    <option value="">Choose your area</option>
                    {ordering.delivery.areas.map((a) => (
                      <option key={t(a.name)} value={t(a.name)}>
                        {t(a.name)}: {formatPrice(a.fee)} delivery
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field id="order-address" label="Delivery address" required error={errors.address?.message}>
                {(p) => <Textarea {...p} {...register("address")} rows={3} autoComplete="street-address" placeholder="Flat, building, street, landmark" />}
              </Field>
              {ordering.delivery.freeAbove !== undefined && (
                <p className="-mt-3 text-caption text-muted">Free delivery on orders over {formatPrice(ordering.delivery.freeAbove)}.</p>
              )}
            </>
          )}

          <Field id="order-notes" label="Notes for the kitchen">
            {(p) => <Textarea {...p} {...register("notes")} rows={2} placeholder="Less spicy, no onion, extra hot…" />}
          </Field>
          <p className="text-caption text-muted">
            No payment here. You'll pay by UPI or cash when you collect or receive your order.
          </p>
        </form>
      )}
    </Drawer>
  );
}
