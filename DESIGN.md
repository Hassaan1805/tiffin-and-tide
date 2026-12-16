# DESIGN.md: Tiffin & Tide

Version 1.0, Stage 1. This is the design source of truth. Every component reads its tokens from `config/site.ts` → CSS variables → Tailwind. Nothing is hard-coded.

---

## 0. Reference analysis (principles taken, nothing copied)

### Reference A: Common Grounds (screenshot)
| What it does | Why it feels atmospheric | Principle we take |
|---|---|---|
| A real exterior photo of the cafe fills the hero (porch, string lights, mismatched chairs) | It shows the *place*, not a product. You can picture sitting there. | The hero shows the cafe's space or its signature item in natural light. Never a generic latte-art stock photo. |
| Location cards overlap the hero photo | Depth and layering: content sits *in* the scene | Let one element overlap a photo edge (the hero info card). Use this once, not everywhere. |
| Dark olive header, peach-orange CTAs | A single warm accent on a deep, earthy base makes CTAs pop without shouting | One earthy dark plus one warm accent. The accent is used only for actions. |
| A circular badge logo with "19 94" | Heritage and craft cues | Support a badge-style logo slot (text or image) from config. |
| **Weaknesses to avoid:** a cluttered top banner, a promo pop-up over the content, uppercase nav at the same weight as the CTAs, text strips on busy photos with weak contrast | | Keep the header calm. No pop-ups. Text over photos always gets a scrim. |

### Reference B: Tofino Coffee Roasting (inspected live; computed styles read from the page)
| Observed | Why it works | Principle we take |
|---|---|---|
| A warm sand background (`#EBE2D3`), not white | Paper-like warmth. The page feels made, not generated. | Use a cream or sand base and save pure white for raised surfaces. |
| Deep teal-green (`#193C3E`) for buttons and the footer, olive header, orange hero CTA | Deep, nature-derived darks feel premium. Orange is the one "do this" colour. | Deep anchor colour + one appetising accent. |
| Petrona serif 700 headings, Libre Franklin **300** body with 0.6px tracking | The serif gives character. The light, tracked body text feels quiet and editorial. | Characterful serif display + calm sans body, with slight positive tracking on small text. (We use a 400 body weight: 300 is too thin on cheap Android screens.) |
| A documentary hero photo (a roaster at work, warm light) | Shows craft and people doing real work | Photos show process, hands, and people *working* rather than posing. |
| A script wordmark logo | Hand-made personality | The logo slot accepts an image. A text fallback uses the display font. |
| **Weaknesses to avoid:** body text at 75% opacity on sand (low contrast), a generic 4-up product grid, a mostly single-column stack with little rhythm | | Never use opacity for text colour (use a real muted token checked for AA). Break the grid with asymmetric sections. |

**Synthesis:** *warm paper base + one deep earthy anchor + one appetising action colour, a characterful serif over a quiet sans, documentary photos of the real place, and layered/overlapping moments used sparingly.* Our identity departs from both references: terracotta and espresso (Mumbai: Mangalore tiles, old Bandra bungalows, kulhad clay) instead of their green/teal; a softer, wonkier serif; and an editorial menu.

---

## 1. Brand personality

**Five adjectives:** Warm · Unhurried · Crafted · Neighbourly · Quietly playful

**Three "never" rules:**
1. **Never shout.** No all-caps paragraphs, no exclamation-mark headlines, no flashing offers, no pop-ups.
2. **Never fake it.** No stock-cliché photos, no unverifiable claims ("best in Mumbai"), no fake urgency timers.
3. **Never hide the essentials.** Hours, location, menu, and a way to order or reserve are always one tap away on mobile.

---

## 2. Colour

### 2a. Three palette directions

| Token | **A. Terracotta & Cream** ✅ recommended | B. Fresh Minimal | C. Dark Moody |
|---|---|---|---|
| `background` | `#F7F1E8` cream | `#FAFAF7` | `#17120F` |
| `surface` | `#FFFBF5` | `#FFFFFF` | `#221B16` |
| `surface-2` (alt sections) | `#EFE5D6` | `#F1F2EE` | `#2B221C` |
| `inverse` (dark bands, footer) | `#2B2118` espresso | `#1C1C1A` | `#0E0B09` |
| `text` | `#2B2118` | `#1C1C1A` | `#F3EADF` |
| `muted` | `#6E5E50` | `#5F6360` | `#B5A595` |
| `primary` (actions) | `#A84B23` terracotta | `#1F5C47` | `#D9824A` |
| `primary-hover` | `#8E3D1B` | `#174836` | `#E59A66` |
| `on-primary` | `#FFFFFF` | `#FFFFFF` | `#17120F` |
| `accent` (decorative) | `#E3A83A` turmeric | `#F2B544` | `#C9A25F` |
| `border` (dividers) | `#E2D5C3` | `#E4E5E0` | `#3A2F27` |
| `input-border` | `#8F7D6B` | `#8A8E89` | `#6E6155` |
| `success` | `#2E7147` | `#2E7147` | `#6FBF8A` |
| `error` | `#B3261E` | `#B3261E` | `#F2867D` |

**Why A:** it reads as Mumbai rather than generic Scandi or Pacific Northwest: terracotta Mangalore tiles, kulhad clay, filter-coffee brown, turmeric. It flatters food photos (warm tones make bread, coffee, and eggs look appetising), and it is the most distinct from both references. B suits clean specialty-coffee bars. C suits evening and cocktail cafes. All three ship as presets in config, and a client picks one or overrides individual hex values.

### 2a-bis. Live palette: D. Forest & Sand (added after launch)
Tiffin & Tide now uses the `forest` preset, inspired by an olive, teal and orange roastery palette: sand `#EDE5D6` background, deep teal `#173638` text and `#193C3E` dark bands, olive `#4A5A2B` buttons, and orange `#E09443` for badges, stars and eyebrows on dark bands.
Measured: text 10.35:1 · muted 5.46:1 · white on olive 7.53:1 · olive on sand 6.02:1 · orange on teal 4.83:1 · teal on orange 4.83:1 · input border 3.6:1. Orange on sand is 2.21:1, so, like turmeric, it's never used as text on light backgrounds. Terracotta stays available as a preset.

### 2b. Contrast checks (WCAG 2.1, measured; palette A)
| Pair | Ratio | Result |
|---|---|---|
| text on background | 14.03 : 1 | AAA |
| text on surface-2 | 12.64 : 1 | AAA |
| muted on background | 5.53 : 1 | AA |
| muted on surface-2 | 4.98 : 1 | AA |
| white on primary (buttons) | 5.68 : 1 | AA |
| white on primary-hover | 7.41 : 1 | AAA |
| primary as text/link on background | 5.06 : 1 | AA |
| primary on surface-2 | 4.56 : 1 | AA (barely, so links on surface-2 must also be underlined) |
| cream on inverse (footer) | 14.03 : 1 | AAA |
| accent on inverse | 7.45 : 1 | AAA |
| **accent on background** | **1.88 : 1** | **FAIL: never use accent for text or icons on light backgrounds.** Use it only on `inverse` bands, as fills behind dark text, or for decoration. |
| input-border on surface (UI component) | 3.83 : 1 | Passes 3:1 |
| success / error on background | 5.24 / 5.82 | AA |
| B: white on primary | 7.84 | AAA. C: dark on primary 6.41 AA, muted on bg 7.77 AAA |

**Text over photos:** always use a scrim, never bare text on a photo.
- Hero: `linear-gradient(to top, rgb(23 18 15 / .78) 0%, rgb(23 18 15 / .45) 45%, transparent 75%)`, with text in the bottom 45%. White on the darkest unscrimmed pixel this allows is ≥ 6.6 : 1 (checked against a mid-grey `#5C5C5C` worst case).
- Or the split hero: text sits on a solid `background`, not on the image.
- Gallery captions sit *below* images, never on top.

### 2c. Veg / non-veg indicators (FSSAI)
| | Symbol | Colour |
|---|---|---|
| Veg | Square outline + **filled circle** | `#0F7A35` (4.85 : 1 on cream) |
| Non-veg | Square outline + **filled triangle** (the FSSAI symbol since 2022; older menus use a circle) | `#8A3A12` brown (6.94 : 1) |
| Egg (optional) | Same as non-veg, labelled "Contains egg" | `#8A3A12` |

The size is 14px (16px on `/m`), drawn in SVG with a 1.5px stroke. It always has an `aria-label` and visually hidden text ("Vegetarian" / "Non-vegetarian"). Colour is never the only signal: the shape differs too.

### 2d. Implementation mapping

> **Stage 3 update:** the project uses Tailwind CSS v4, which is configured in CSS, not `tailwind.config.ts`. The real mapping lives in `app/globals.css` (`@theme inline { --color-primary: var(--primary); … }`), and `lib/theme.ts` injects hex values from config into `:root`. Opacity modifiers (`bg-primary/10`) still work through `color-mix`. The snippets below show the original v3-style plan and are kept for reference.
```css
/* app/globals.css: values injected from config/site.ts theme at build */
:root {
  --bg: 247 241 232;        /* RGB channels so Tailwind can apply alpha */
  --surface: 255 251 245;
  --surface-2: 239 229 214;
  --inverse: 43 33 24;
  --text: 43 33 24;
  --muted: 110 94 80;
  --primary: 168 75 35;
  --primary-hover: 142 61 27;
  --on-primary: 255 255 255;
  --accent: 227 168 58;
  --border: 226 213 195;
  --input-border: 143 125 107;
  --success: 46 113 71;
  --error: 179 38 30;
  --veg: 15 122 53;
  --nonveg: 138 58 18;
  --whatsapp: 30 122 76;     /* darkened WhatsApp green: white text 5.33:1 (the brand #25D366 fails AA) */
}
```
```ts
// tailwind.config.ts (excerpt)
colors: {
  bg: "rgb(var(--bg) / <alpha-value>)",
  surface: { DEFAULT: "rgb(var(--surface) / <alpha-value>)", 2: "rgb(var(--surface-2) / <alpha-value>)" },
  inverse: "rgb(var(--inverse) / <alpha-value>)",
  text: "rgb(var(--text) / <alpha-value>)",
  muted: "rgb(var(--muted) / <alpha-value>)",
  primary: { DEFAULT: "rgb(var(--primary) / <alpha-value>)", hover: "rgb(var(--primary-hover) / <alpha-value>)", fg: "rgb(var(--on-primary) / <alpha-value>)" },
  accent: "rgb(var(--accent) / <alpha-value>)",
  border: "rgb(var(--border) / <alpha-value>)",
  "input-border": "rgb(var(--input-border) / <alpha-value>)",
  success: "rgb(var(--success) / <alpha-value>)",
  error: "rgb(var(--error) / <alpha-value>)",
  veg: "rgb(var(--veg) / <alpha-value>)",
  nonveg: "rgb(var(--nonveg) / <alpha-value>)",
  whatsapp: "rgb(var(--whatsapp) / <alpha-value>)",
}
```
`config/site.ts` → `theme: { preset: "terracotta" | "forest" | "minimal" | "moody", overrides?: Partial<Tokens> }`. The root layout writes the variables into a `<style>` tag on the server, so there is no flash and no layout shift.

---

## 3. Typography

| Role | Font | Why |
|---|---|---|
| Display / headings | **Fraunces** (Google, variable: `opsz`, `SOFT`, `WONK`) | A soft, slightly wonky old-style serif: characterful and warm, and different from both references (Petrona, slab sans). `SOFT 50` rounds the terminals, which feels hand-made. |
| Body / UI / prices | **Inter** (Google, variable) | Very readable at small sizes on low-end Android. Includes the **₹ (U+20B9)** glyph and tabular figures (`tnum`) for aligned prices. |
| Future Hindi/Marathi | **Tiro Devanagari Hindi / Marathi** (display) + **Noto Sans Devanagari** (body) | Pairs in tone with Fraunces and Inter. Loaded only when the locale is active. |

**₹ rule:** prices are *always* rendered by `<Price>` in Inter with `font-variant-numeric: tabular-nums`, so we never depend on the display font having ₹. Format: `new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })` → `₹1,250`. Stage 3 adds a glyph test to the 404 page as a sanity check.

Loaded via `next/font/google`: `display: "swap"`, `subsets: ["latin", "latin-ext"]`, `adjustFontFallback` on (prevents CLS). Fraunces loads axes `opsz, SOFT` and weights 400–700.

### Type scale (mobile → desktop, fluid with `clamp`)
| Token | Font | Size | Line height | Tracking | Weight |
|---|---|---|---|---|---|
| `display` (hero H1) | Fraunces opsz 144, SOFT 50 | `clamp(2.5rem, 7vw + 1rem, 5.5rem)` 40→88px | 1.02 | −0.02em | 500 |
| `h1` (page titles) | Fraunces | `clamp(2.25rem, 4vw + 1rem, 3.75rem)` 36→60 | 1.05 | −0.015em | 500 |
| `h2` (section) | Fraunces | `clamp(1.875rem, 2.5vw + 1rem, 3rem)` 30→48 | 1.1 | −0.01em | 500 |
| `h3` | Fraunces | `clamp(1.375rem, 1vw + 1rem, 1.75rem)` 22→28 | 1.2 | −0.005em | 600 |
| `h4` / menu item name | Fraunces opsz 24 | 1.125rem → 1.25rem 18→20 | 1.25 | 0 | 600 |
| `eyebrow` | Inter | 0.8125rem 13px | 1.2 | **+0.14em**, uppercase | 600 |
| `lead` | Inter | 1.125rem → 1.25rem 18→20 | 1.6 | 0 | 400 |
| `body` | Inter | 1rem 16px (never smaller for paragraphs) | 1.65 | +0.005em | 400 |
| `small` / descriptions | Inter | 0.9375rem 15px | 1.55 | +0.01em | 400 |
| `caption` / badges | Inter | 0.8125rem 13px (floor) | 1.4 | +0.02em | 500 |
| `price` | Inter, tabular | 1rem → 1.0625rem | 1 | 0 | 600 |

Rules: paragraphs max `65ch`. Headings use `text-wrap: balance` and paragraphs `text-wrap: pretty`. Italic Fraunces is allowed for *one* emphasised word in a headline (e.g. "Slow mornings, *strong* coffee"), which is our signature typographic move. Uppercase is only for eyebrows and badges.

---

## 4. Spacing, layout, rhythm

- **Base unit 4px.** Scale (Tailwind default) used: `1 2 3 4 6 8 12 16 20 24 32` (4px → 128px). Off-scale values are not allowed.
- **Containers:**
  - `prose`: 680px (story text, legal)
  - `default`: 1200px (most sections)
  - `wide`: 1440px (gallery, hero split)
  - Side padding: 20px (<640), 32px (≥640), 48px (≥1024)
- **Section rhythm:** vertical padding `py-16` (64px) mobile → `py-24` (96px) md → `py-32` (128px) on hero-adjacent and feature sections. Alternating `bg` / `surface-2` / an occasional `inverse` band; never two `inverse` sections in a row.
- **Grid:** 4 columns mobile, 8 tablet, 12 desktop, with 20/24/32px gutters.
- **Asymmetry (required in ≥2 sections):**
  1. *Story teaser*: image spans columns 1–7 and bleeds off the left edge; text sits in columns 8–12, offset down 96px; a small secondary photo overlaps the main image's bottom-right corner.
  2. *Signature items*: one large feature (columns 1–7, 4:5) plus two stacked (columns 8–12, 4:3), not three equal cards.
  3. *Gallery*: an editorial grid with mixed spans (2×2, 1×2, 1×1), not uniform tiles.
- **Tap targets:** minimum **48×48px** on mobile (buttons use `min-h-12`; icon buttons `size-12`; menu "Add" button 48px; filter chips `h-11` plus a 4px gap, which gives a 48px hit area). Adjacent targets are at least 8px apart.
- **Mobile sticky bar:** 64px tall + `env(safe-area-inset-bottom)`. The page gets matching bottom padding so nothing hides under it.

---

## 5. Radius, shadow, border

| Token | Value | Used for |
|---|---|---|
| `radius-sm` | 6px | badges, chips, inputs |
| `radius-md` | 12px | buttons, cards, menu images |
| `radius-lg` | 20px | large photos, drawer top corners, modals |
| `radius-full` | 9999px | status pill, FAB, veg dots inside squares (0 radius on the square) |

**Shadows (warm-tinted, never grey):**
- `shadow-sm`: `0 1px 2px rgb(43 33 24 / .06), 0 1px 1px rgb(43 33 24 / .04)` for cards at rest
- `shadow-md`: `0 8px 24px -8px rgb(43 33 24 / .18)` for the sticky header (once scrolled), hover, and the floating hero card
- `shadow-lg`: `0 24px 48px -12px rgb(43 33 24 / .28)` for the drawer, lightbox, and FAB

**Borders:** 1px `border` for dividers and card outlines. 1.5px `input-border` for inputs. Dashed lines only for the decorative menu leader dots (`·····`). Cards are *either* bordered *or* shadowed, never both.

---

## 6. Motion

Library: `motion` (Framer Motion). Everything is wrapped in `<MotionConfig reducedMotion="user">`, plus CSS `@media (prefers-reduced-motion: reduce)`, which disables transforms and keeps opacity changes ≤150ms.

| Token | Duration | Easing |
|---|---|---|
| `fast` | 150ms | `cubic-bezier(.2,.0,0,1)` for hover, press, focus |
| `base` | 250ms | `cubic-bezier(.2,.8,.2,1)` for tabs, chips, accordions |
| `slow` | 450ms | `cubic-bezier(.16,1,.3,1)` (expo-out) for scroll reveals, drawer, lightbox |

**Animates:**
- Scroll reveal: fade in plus 16px rise, once only, `viewport: { once: true, margin: "-10% 0px" }`, staggered 60ms across up to 4 children. Never on the hero H1 (LCP).
- Images: a slow 1.0 → 1.04 scale on hover (desktop only, 600ms).
- Buttons: background colour change plus `translateY(1px)` on press.
- Order drawer: slides up with a spring (`stiffness 380, damping 36`). The backdrop fades.
- "Added to order" feedback: the counter badge pops (scale 1 → 1.2 → 1) and an `aria-live` announcement fires.
- Category tab underline: a shared `layoutId` slide.
- Open/Closed pill: a gentle 2s opacity pulse on the dot only, and only when open.

**Never animates:** layout-shifting properties (width/height/top), the hero image or text on load (LCP must be instant), parallax, auto-advancing carousels (reviews move only on user input), scroll-jacking, cursor followers, anything on `/m`, or any text longer than one line letter by letter.

---

## 7. Components

### Buttons (all `min-h-12`, `px-6`, `radius-md`, Inter 600 15px, +0.01em, focus ring `2px solid text` + `2px offset`)
| Variant | Style | Use |
|---|---|---|
| **Primary** | `bg-primary text-primary-fg`, hover `primary-hover` | Main action per section: Reserve a Table, View Menu |
| **Secondary** | `border-1.5 border-text text-text bg-transparent`, hover `bg-text/5` | Second action: Get Directions, See full menu |
| **Ghost** | text only + underline on hover, arrow icon slides 4px | Tertiary/inline: "Read our story →" |
| **WhatsApp** | `bg-whatsapp text-white` + lucide `MessageCircle` icon | Every WhatsApp action. Always labelled "Order on WhatsApp" / "Confirm on WhatsApp", never icon-only except the FAB (which has an aria-label) |
| **On dark** (inverse bands) | Primary stays terracotta. Secondary becomes `border-bg text-bg` | |
| Sizes | `sm` (h-10, desktop only), `md` (h-12, default), `lg` (h-14, hero CTAs) | |
| States | `disabled`: 50% opacity, no pointer. `loading`: spinner replaces the icon, label kept, `aria-busy` | |

At most **two** buttons side by side. The primary always comes first (left, or on top on mobile, where they stack full-width).

### Cards
- **Feature card** (signature items): image 4:5 or 4:3 with `radius-lg`, then name (h3), one-line description, price, and a ghost link. No border; the image carries it.
- **Info card** (hours, events): `bg-surface`, `radius-md`, `shadow-sm`, `p-6`.
- **Review card**: large Fraunces italic quote, name + source in `caption muted`, stars as 16px icons with a text equivalent ("Rated 5 out of 5").

### Menu item row (core component, editorial style)
```
[■●] Masala Chai Cold Brew  · · · · · · · · · · · ·  ₹260
     Cold-steeped for 18 hrs with house chai spice…    [ + Add ]
     BESTSELLER  VEGAN
     Regular ₹260 · Large ₹320
```
- The name and price sit on one baseline, joined by a dotted leader (hidden below 360px). On mobile, the name and price stack when the name wraps beyond 2 lines.
- The description is clamped to 2 lines in `small muted`, with an optional 72px square thumbnail on the right (`radius-md`), only when an image exists. With no image, the row stays text-only (no placeholder grey box).
- Variants show as a segmented chip group (48px tall), and the selected variant's price updates the displayed price.
- Unavailable items show at 55% opacity with a "Sold out today" badge, and the Add button is disabled.
- The "Add" button (secondary, 48px) changes to a `– 1 +` stepper once the item is in the order.
- Rows are separated by 1px `border`, with `py-5`.

### Badges (`caption`, uppercase, `radius-sm`, `px-2 h-6`)
| Badge | Style |
|---|---|
| Bestseller | `bg-accent text-text` (7.45 : 1 espresso text on turmeric) |
| New | `bg-primary text-primary-fg` |
| Spicy | `border border-error text-error` + lucide `Flame` 12px |
| Vegan / Gluten-free | `border border-success text-success` |
| Veg / Non-veg | the FSSAI SVG symbols (§2c), not a text badge |
| Open now / Closed | pill, `radius-full`, `bg-success/10 text-success` or `bg-error/10 text-error`, plus a 6px dot and text ("Open · closes 11 pm") |

### Inputs
- Height 48px, `bg-surface`, `border-1.5 border-input-border`, `radius-sm`, Inter 16px (16px prevents iOS zoom).
- Label always visible above the field (no placeholder-as-label), `small`, weight 500. A required-field star (`*`) carries `aria-hidden` and the input carries `aria-required`.
- Focus: border `primary` plus a 3px ring `primary/25`.
- Error: border `error`, an error message below with lucide `AlertCircle`, linked via `aria-describedby`, and `aria-invalid`.
- The phone field has a fixed `+91` prefix segment, `inputmode="tel"`, and `autocomplete="tel-national"`.
- Selects and date pickers are native on mobile (best UX on Android) and styled to match.
- The checkbox is 24px with a 48px hit area via its label.

### Other building blocks (defined in Stage 3)
`Section` (bg variant + padding), `Container` (size), `Heading` (eyebrow + title + lead, with level and visual size decoupled), `Price`, `VegMark`, `OpenStatus`, `Badge`, `Chip`, `Drawer` (focus-trapped, Esc closes), `Lightbox` (arrow keys, Esc, focus return), `Tabs` (roving tabindex), `StickyActionBar`, `WhatsAppFab`.

---

## 8. Photography direction (brief for clients, expanded in Stage 6)

- Natural daylight, warm white balance, real tables, a little mess allowed (crumbs, a half-drunk cup).
- Hands and process: pouring, pulling a shot, kneading, plating.
- Interiors shot at eye level from a seat, not from the doorway.
- Food: 45° or overhead, shallow depth of field, *no* props that aren't sold there.
- Grade all images the same way (slight warmth, lifted blacks) so the gallery feels like one story.
- Banned: posed laughing groups, latte-art-only stock, empty glossy interiors, watermarks, text baked into images.

---

## 9. Self-critique (senior designer pass)

| Concern | Fix applied |
|---|---|
| Terracotta CTA plus turmeric accent risks two competing "loud" colours | Turmeric is restricted to badges, dark bands, and decoration. Only terracotta means "action". |
| Fraunces at full WONK can look gimmicky in long headings | WONK is off by default and SOFT is 50. Only the display size at ≥ 72px uses opsz 144. |
| The light 300 body weight in Tofino looked elegant but fails on budget phones | Body is 400 and descriptions never go below 15px. |
| Brand WhatsApp green `#25D366` with white text is 1.98 : 1 | A darker `#1E7A4C` gives 5.33 : 1 while still reading as "WhatsApp". |
| Dotted menu leaders break on narrow screens (390px) | Leaders are hidden below 360px, and the price wraps to its own line when the name runs longer than 2 lines. |
| Text on hero photos fails on bright images | A mandatory gradient scrim (§2b), or the split layout where text sits on solid cream. |
| Accent on cream fails (1.88) | Documented as a hard rule. A warning comment next to the `accent` token in `tokens.ts` repeats it, and no component maps `accent` to a text colour on light backgrounds. |
| Too many section background switches can feel busy | Max 3 background types, and the `inverse` band is used at most twice per page (story/CTA + footer). |
| Mobile 390px: two CTAs side by side cramp | Buttons stack full-width below 480px, primary on top. |
| Desktop 1440px: content can feel lost | `default` 1200px container. Hero and gallery use `wide` 1440px for drama, and text never exceeds 65ch. |

---

**Awaiting your approval** on: (1) palette direction A, (2) Fraunces + Inter, (3) the editorial menu-row style. After that, Stage 2 covers the folder structure, the full `config/site.ts`, and `data/menu.ts`.
