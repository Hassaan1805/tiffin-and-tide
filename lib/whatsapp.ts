/* WhatsApp message builders. Pure, safe for client components. */
import { formatPrice } from "@/lib/format";

export function waLink(number: string, message?: string): string {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export interface OrderLine {
  /** itemId + variant + add-ons; identical choices merge into one line. */
  key: string;
  itemId: string;
  name: string;
  variantLabel?: string;
  addOnLabels: string[];
  unitPrice: number;
  qty: number;
}

export interface OrderTotals {
  subtotal: number;
  packaging: number;
  delivery: number;
  total: number;
}

export function lineLabel(line: OrderLine): string {
  const extras = [line.variantLabel, ...line.addOnLabels].filter(Boolean);
  return extras.length ? `${line.name} (${extras.join(", ")})` : line.name;
}

export function buildOrderMessage(input: {
  greeting: string;
  lines: OrderLine[];
  totals: OrderTotals;
  type: "pickup" | "delivery";
  name: string;
  phone: string;
  area?: string;
  address?: string;
  notes?: string;
}): string {
  const { greeting, lines, totals, type, name, phone, area, address, notes } = input;
  const rows = lines.map((l) => `${l.qty} × ${lineLabel(l)} = ${formatPrice(l.unitPrice * l.qty)}`);
  const money = [
    `Subtotal: ${formatPrice(totals.subtotal)}`,
    totals.packaging ? `Packaging: ${formatPrice(totals.packaging)}` : null,
    type === "delivery" ? `Delivery${area ? ` (${area})` : ""}: ${totals.delivery ? formatPrice(totals.delivery) : "Free"}` : null,
    `*Total: ${formatPrice(totals.total)}*`,
  ].filter(Boolean);
  const details = [
    `Order type: ${type === "delivery" ? "Delivery" : "Pickup"}`,
    `Name: ${name}`,
    `Phone: +91 ${phone}`,
    type === "delivery" && address ? `Address: ${address}` : null,
    notes ? `Notes: ${notes}` : null,
  ].filter(Boolean);

  return [greeting, "", ...rows, "", ...money, "", ...details].join("\n");
}

export function buildReservationMessage(input: {
  cafeName: string;
  name: string;
  phone: string;
  dateLabel: string;
  time: string;
  partySize: string;
  occasion?: string;
  notes?: string;
}): string {
  const { cafeName, name, phone, dateLabel, time, partySize, occasion, notes } = input;
  return [
    `Hi ${cafeName}! I've just requested a table on your website:`,
    "",
    `Date: ${dateLabel}`,
    `Time: ${time}`,
    `Guests: ${partySize}`,
    occasion ? `Occasion: ${occasion}` : null,
    notes ? `Notes: ${notes}` : null,
    "",
    `Name: ${name}`,
    `Phone: +91 ${phone}`,
  ]
    .filter((l) => l !== null)
    .join("\n");
}
