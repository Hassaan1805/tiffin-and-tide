# Customize-before-launch checklist (per client)

Copy this into the client's ticket and tick as you go.

## 1. Collect from the client
- [ ] Cafe name, short name, one-line tagline, founding year
- [ ] Logo (SVG or a PNG at least 1000 px wide, transparent background), or "text logo is fine"
- [ ] Full menu with current prices, veg/non-veg/egg for every dish, bestsellers, sizes and extras
- [ ] Whether prices include GST (and which rate)
- [ ] Photos (see [PHOTO-GUIDE.md](PHOTO-GUIDE.md))
- [ ] Opening hours for each day, kitchen closing time, holiday closures
- [ ] Phone number for calls, and the WhatsApp number for orders (they can differ)
- [ ] Email for reservation requests
- [ ] Exact address, landmark, parking notes
- [ ] Google Maps pin (share link) and the Google Business Profile link
- [ ] **FSSAI licence/registration number** (14 digits; mandatory on menus)
- [ ] GSTIN (optional)
- [ ] Instagram handle; Zomato, Swiggy and Google review links
- [ ] Amenities: Wi-Fi, dogs, outdoor seating, live music, laptops, parking, step-free access
- [ ] Reservation rules: slot times, max party size, closed days, how far ahead
- [ ] WhatsApp ordering: on/off, minimum order, delivery areas and fees, free-delivery threshold, packaging fee, last-order time, pickup
- [ ] 3–6 genuine reviews (with permission), or leave the section empty
- [ ] Upcoming events, if any
- [ ] Their story: how it started, what's special (ask for real details, not slogans)
- [ ] Legal business name for the privacy and terms pages

## 2. Edit
- [ ] `config/site.ts`: every `// REPLACE` line
- [ ] `config/site.ts`: copy (hero, story, pages, about, FAQs) in the cafe's own voice
- [ ] `config/site.ts`: `theme.preset` chosen; any overrides contrast-checked
- [ ] `data/menu.ts`: all items, prices, diets and tags; sold-out items set `available: false`
- [ ] `menu.taxNote` matches `pricesIncludeTax`
- [ ] Photos in `public/images/`, with alt text written for each
- [ ] Favicon (`app/icon.png` and `app/apple-icon.png`) if they have a logo
- [ ] Legal text reviewed, then `legal.isPlaceholder: false`
- [ ] `demoMode: false` (only once reviews and events are real)
- [ ] `seo.siteUrl` set to the production domain, plus `seo.googleBusinessUrl`

## 3. Configure
- [ ] Vercel project created and environment variables added (Resend key, to-email, from-email)
- [ ] Sending domain verified in Resend (so emails don't land in spam)
- [ ] Custom domain connected in Vercel, HTTPS active
- [ ] Analytics variables (optional)

## 4. Test on a real phone (Android and iPhone)
- [ ] "Open now" shows the right status at the right time
- [ ] Place a test WhatsApp order: the message arrives on the **cafe's** phone and looks right
- [ ] Delivery fee, free-delivery threshold and minimum order behave as agreed
- [ ] Submit a test reservation: the email arrives (check spam), and "Confirm on WhatsApp" works
- [ ] Call button dials the right number; Get Directions opens the right pin
- [ ] Table QR code scans and opens `/m`
- [ ] Print the menu page (Ctrl/Cmd + P) and check it fits
- [ ] Lighthouse (Chrome DevTools → Lighthouse → Mobile): aim for 95+ on Performance, Accessibility, Best Practices and SEO

## 5. Launch
- [ ] Sitemap submitted in Google Search Console
- [ ] Website link added to the Google Business Profile and the Instagram bio
- [ ] QR codes printed and placed on tables
- [ ] Client shown how to send monthly updates ([MONTHLY-UPDATES.md](MONTHLY-UPDATES.md))
