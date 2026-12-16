# Monthly updates

## For the client: how to send changes

Send one WhatsApp message (or email) per month, before the 25th, in this shape:

```
MENU UPDATE – <cafe name> – <month>

PRICE CHANGES
- Cappuccino: Regular 260 → 280, Large 310 → 330

NEW DISHES
- Name: Kokum spritz
  Price: 240
  Veg / Non-veg / Egg: Veg
  Category: Cold brews & iced
  Description (1–2 lines): Kokum, soda, mint, a little black salt.
  Tags (optional): New, Vegan
  Photo (optional): attached

REMOVE
- Alphonso panna cotta

SOLD OUT FOR NOW (keep on menu)
- Almond croissant, back next week

OTHER
- Closed 26 Jan
- New event: Jazz night, Fri 14 Feb, 8 pm, free
```

Urgent changes (a dish sold out today, closed early) can be sent any time.

---

## For you: how to apply them

All edits happen in `data/menu.ts` (menu) and `config/site.ts` (everything else).

| Change | Where and what |
|---|---|
| Price | `data/menu.ts`: the item's `price`. With sizes, change each `variants[].price`, and set `price` to the cheapest one (the build checks this) |
| New dish | Copy a similar item and give it a **new, unique `id`** (kebab-case, e.g. `"kokum-spritz"`). Never reuse an old id |
| Remove a dish | Delete the item. If it's in `home.signature.itemIds`, replace that id too (the build will tell you) |
| Temporarily sold out | `available: false`, optionally `availabilityNote: "Back next week"` |
| Tags | `tags: ["new", "vegan"]`; remove `"new"` after a month or two |
| New photo | Save to `public/images/menu/<id>.jpg` (square, 800 px or larger) and add `image: { src: "/images/menu/<id>.jpg", alt: "…", width: 800, height: 800 }` |
| Menu date | `menu.updatedLabel: "Updated February 2027"` |
| Holiday hours | `config/site.ts` → `hours.special`: `{ date: "2027-01-26", ranges: [], note: "Closed for Republic Day" }` |
| No bookings on a date | `reservations.closedDates: ["2027-01-26"]` |
| Event | `events.items`: add an entry; past events vanish automatically |
| Delivery fee or area | `ordering.delivery.areas` |

Then:

```bash
npm run build      # catches typos and broken references
git add -A && git commit -m "Menu update: February 2027"
git push           # Vercel redeploys in about a minute
```

Check the live `/menu` on your phone, and reply to the client with a screenshot.

**Tip:** keep the client's message in the commit description, so you can always see why a price changed.
