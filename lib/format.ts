/* Pure formatting helpers, safe to import from client components. */

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** 1250 → "₹1,250" (Indian digit grouping: 125000 → "₹1,25,000"). */
export function formatPrice(amount: number): string {
  return inr.format(amount);
}
