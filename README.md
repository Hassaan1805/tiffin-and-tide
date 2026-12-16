# Tiffin & Tide

Website for *Tiffin & Tide*, an all-day brunch and specialty coffee cafe in Bandra West, Mumbai: Next.js 16, TypeScript, Tailwind CSS 4.
It's config-driven: every business detail lives in **two files**, so it can be rebranded for another cafe in hours, not days.

- **`config/site.ts`**: name, story, theme, contact, hours, photos, reviews, events, reservations, WhatsApp ordering, FAQs, SEO, legal
- **`data/menu.ts`**: categories, items, prices (₹), veg/non-veg/egg, tags, sizes, extras, availability

The demo cafe, *Tiffin & Tide* (Bandra West), is fictional. Its reviews and events are labelled "Demo content" while `demoMode: true`.

---

## What's inside

| Page | What it does |
|---|---|
| `/` | Hero with live Open/Closed status, signature dishes, story, menu preview, gallery with lightbox, amenities, events, reviews carousel, map and hours, Instagram grid, final call to action |
| `/menu` | Search, filters (veg only, bestsellers, vegan, spicy), sticky category tabs with scroll-spy, **WhatsApp ordering** (sizes, extras, quantities, pickup/delivery, fees, minimum order, cutoff time), print-friendly |
| `/m` | **Table QR menu**: no header, photos or ordering code; loads fast on café Wi-Fi |
| `/reserve` | Booking form (+91 validation, only real open slots), emails the cafe, then offers "Confirm on WhatsApp" |
| `/about`, `/events`, `/gallery`, `/contact` | Story and values, upcoming events, filterable gallery, contact options, map and FAQ |
| `/privacy`, `/terms` | Placeholder legal text from config (marked "replace before launch") |

Also: per-page SEO metadata, JSON-LD (CafeOrCoffeeShop, Menu, Event, FAQPage), `sitemap.xml`, `robots.txt`, a generated favicon, a mobile action bar (Menu / Order / Reserve / Call), a floating WhatsApp button, optional consent-based analytics, and WCAG AA contrast throughout.

---

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build` (production build), `npm start` (serve the build), `npm run typecheck`.

> **If photos don't load locally on Windows** and the terminal shows `unable to verify the first certificate`, your antivirus or network is inspecting HTTPS. Start with `node --use-system-ca node_modules/next/dist/bin/next dev` to trust the Windows certificate store. Vercel isn't affected.

---

## Environment variables (all optional)

Copy `.env.example` to `.env.local` locally, and add the same keys in **Vercel → Project → Settings → Environment Variables**.

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com) (free tier is plenty for a cafe) |
| `RESERVATION_TO_EMAIL` | The cafe's inbox for table requests |
| `RESERVATION_FROM_EMAIL` | Sender on a domain verified in Resend, e.g. `Tiffin & Tide <bookings@tiffinandtide.in>` |
| `NEXT_PUBLIC_ANALYTICS_SRC` | Plausible/Umami script URL. Turns on analytics **and** the consent prompt |
| `NEXT_PUBLIC_ANALYTICS_DOMAIN` | Site domain for Plausible's `data-domain` |

Without the Resend keys, bookings still go through: they're printed in **Vercel → Logs** (`[reserve] …`), and the guest is offered "Confirm on WhatsApp". So no booking is lost, but set up email before launch.

---

## Rebrand for a new cafe

1. **Duplicate the repo** (GitHub → *Use this template*, or copy the folder into a new repo).
2. **`config/site.ts`**: work top to bottom. Every line marked `// REPLACE` must change. Key parts:
   - `brand`: name, tagline, logo (`{ type: "text" }` or `{ type: "image", src: "/images/logo.svg", … }`)
   - `theme.preset`: `"terracotta"` · `"forest"` · `"minimal"` · `"moody"`, and optional single-colour `overrides` (check contrast if you change colours; see DESIGN.md §2)
   - `contact`: phone (`+91…`), WhatsApp (digits only, `91…`), address, geo, map links, **FSSAI number**
   - `hours.weekly` (`close` earlier than `open` means after midnight), plus `hours.special` for holidays
   - `home`, `pages`, `about`: all the copy
   - `gallery`, `testimonials`, `events`, `faqs`
   - `reservations` (time slots, party size, closed days) and `ordering` (minimum order, delivery areas and fees, cutoff)
   - `seo.siteUrl`: the real domain
   - `demoMode: false` once reviews and events are real
3. **`data/menu.ts`**: replace the categories and items (see the comment at the top of the file).
4. **Photos**: put the client's images in `public/images/` and reference them as `{ src: "/images/hero.jpg", alt: "…", width: 2400, height: 1600 }`. See [docs/PHOTO-GUIDE.md](docs/PHOTO-GUIDE.md).
5. **Favicon** (optional): drop `app/icon.png` (512×512) and `app/apple-icon.png` (180×180) and delete `app/icon.tsx` and `app/apple-icon.tsx`. Otherwise a letter icon is generated from the brand name and theme.
6. Run `npm run build`. **The build fails on content mistakes** (duplicate item ids, a signature dish without a photo, a malformed phone or FSSAI number) and lists exactly what to fix.

Map links: in Google Maps, search the cafe, then *Share → Embed a map* and copy the `src` URL into `mapsEmbedUrl`. *Share → Copy link* goes into `directionsUrl`. Coordinates: right-click the pin.

---

## Deploy to Vercel via GitHub

1. Push the project to a new GitHub repository.
2. On [vercel.com](https://vercel.com): **Add New → Project → Import** the repo. The defaults are correct (Next.js, `npm install`, `npm run build`).
3. Add environment variables (above), then **Deploy**.
4. **Settings → Domains**: add the client's domain and follow the DNS instructions.
5. Update `seo.siteUrl` in `config/site.ts` to that domain and push. Vercel redeploys automatically on every push.
6. Submit `https://<domain>/sitemap.xml` in Google Search Console and add the website link to the Google Business Profile.

Pages are static and refresh every 6 hours, so past events disappear by themselves. The "Open now" status and booking slots are computed live in the visitor's browser, always in **Asia/Kolkata** time.

---

## QR code for table menus (`/m`)

1. Use the URL `https://<domain>/m?utm_source=qr` (the parameter lets analytics count QR scans).
2. Create the code in Chrome (right-click page → *Create QR code*) or any free generator. Choose PNG or SVG, at least 1000 px, error correction "M" or higher.
3. Print at **at least 3 × 3 cm**, dark on light, with a short label such as "Scan for the menu".
4. Test it on an Android phone and an iPhone before printing in bulk.

The QR menu has no ordering (guests order at the table), and `robots.txt` keeps it out of Google so it doesn't compete with `/menu`.

---

## Project structure

```
config/site.ts        ← per client: everything business-specific
data/menu.ts          ← per client: the menu
config/themes.ts      palette presets
types/                config and menu schemas (don't edit per client)
app/                  routes: (site)/… pages with header and footer, m/ QR menu, api/reserve
components/
  ui/                 Button, Section, Container, Heading, Photo, Badge, VegMark, Price, form fields, Drawer…
  layout/             Header, Footer, mobile action bar, WhatsApp button, Open/Closed status
  home/               home page sections
  menu/               menu browser, item row, cart, order and options drawers
  reserve/ events/ gallery/ location/ legal/ seo/
lib/                  hours, reservation rules, WhatsApp messages, schemas, SEO, structured data
docs/                 client checklist, monthly updates, photo guide, roadmap
DESIGN.md             the design system
```

More: [docs/CHECKLIST.md](docs/CHECKLIST.md) · [docs/MONTHLY-UPDATES.md](docs/MONTHLY-UPDATES.md) · [docs/PHOTO-GUIDE.md](docs/PHOTO-GUIDE.md) · [docs/ROADMAP.md](docs/ROADMAP.md)
