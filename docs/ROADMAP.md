# Roadmap: improvement ideas for later

Ordered by likely value to a cafe client. Each can be sold as an add-on.

## 1. Online payments (UPI / Razorpay)
Let WhatsApp orders be paid upfront, which cuts down on no-shows for pickup.
- **Simple version:** after the order message is built, show a UPI deep link (`upi://pay?pa=<vpa>&pn=<name>&am=<total>&cu=INR`) and a QR, with the amount pre-filled. No backend, no fees.
- **Full version:** Razorpay Checkout with a `/api/orders` route that creates the order and verifies the payment signature in a webhook, then sends the WhatsApp message with "PAID" in it. Needs a database for order status (Vercel Postgres or Supabase).
- Config: `ordering.payments: { upiId, razorpayKeyId }`.

## 2. Loyalty programme
"Every 10th coffee free", without cards to lose.
- Keyed by phone number: the cafe enters it at checkout on a simple `/staff` page (password-protected), and guests check their stamps at `/loyalty`.
- Needs a small database and OTP or WhatsApp verification.
- A lighter alternative: a printed QR stamp card that links to a WhatsApp message.

## 3. Hindi and Marathi
The schema is ready: every text field accepts `{ en, hi, mr }`, interface labels live in `lib/ui.ts`, and `t()` resolves them.
- Add locale routes (`/hi/…`, `/mr/…`) with a language switcher in the header.
- Load **Tiro Devanagari Hindi/Marathi** (display) and **Noto Sans Devanagari** (body) only for those locales.
- Translate `data/menu.ts` names and descriptions, but keep dish names recognisable (for example "मसाला चाय (Masala chai)").
- Add `hreflang` alternates to the metadata.

## 4. Table-side ordering from the QR menu
Turn `/m` into an order-at-table flow: `/m?table=7` adds a table number, reuses the existing cart and options drawer, and sends the order to the kitchen.
- **Simple version:** send to the cafe's WhatsApp with "Table 7" at the top.
- **Full version:** a live kitchen screen (`/kitchen`) using a realtime database, with a "ready" status shown back to the guest.

## 5. Newsletter signup
A one-field form ("Get new bakes and events, once a month") in the footer and on the events page.
- Use Resend Audiences (already a dependency) through a `/api/subscribe` route, with the same honeypot and rate limit as reservations.
- Double opt-in email, an unsubscribe link, and a consent line (DPDP Act).
- Add WhatsApp broadcast opt-in as a second checkbox, since many Indian cafes see better open rates there.

## Smaller wins
- Google review widget: pull the latest rating from the Places API at build time, which replaces the sample reviews automatically.
- "Today's specials" block that the client edits through a Google Sheet (fetched at build or revalidate).
- Gift cards and event tickets (pairs with Razorpay).
- A staff-editable menu: a tiny admin page writing to a database, so price changes don't need a redeploy.
- Lighthouse CI in GitHub Actions, failing the PR if mobile performance drops below 90.
