# Photo guide: what each cafe must supply

Photo quality decides how premium the site looks. A phone camera in good daylight is enough; a cheap shoot beats stock photos every time.

## The shot list

| # | Shot | Used for | Aspect | Minimum size | How many |
|---|---|---|---|---|---|
| 1 | **Hero**: the best seat in the house, or the signature dish on a real table, in daylight | Home hero, social share image | 3:2 landscape | 2400 × 1600 | 1 (send 3 to choose from) |
| 2 | **Interiors**: seating, the counter, the light, details (tiles, plants, shelves) | Gallery, story, about | Mix of 3:2 and 4:5 | 2000 px long edge | 4–6 |
| 3 | **Food and drink**: the signature dishes and best-sellers | Signature section, menu thumbnails, gallery | 4:5 portrait **and** 1:1 square crop | 1500 px | 6–10 |
| 4 | **Process**: hands pouring, pulling a shot, kneading, plating | Story section, gallery | 4:5 | 1500 px | 2–4 |
| 5 | **Exterior and signboard**: so people recognise it from the street | Contact page, gallery | 3:2 | 2000 px | 1–2 |
| 6 | **Team** (optional): candid, at work, not posed in a line | About page | 4:5 | 1200 px | 1 per person |
| 7 | **Events** (if any): a real past event, people in the space | Events section | 16:10 | 1600 px | 1 per event |
| 8 | **Logo**: SVG preferred, otherwise a transparent PNG | Header, favicon | any | 1000 px wide | 1 |

**Total:** roughly 15–25 photos.

## How to shoot them

- **Light:** daylight from a window, mid-morning or late afternoon. No flash, and avoid yellow tube lights.
- **Food:** shoot from 45° for drinks and stacked dishes, and straight down (overhead) for spreads. Get close. Wipe drips off the plate.
- **Styling:** use only props the cafe really uses. A half-drunk cup or a few crumbs are fine; they look real.
- **Interiors:** shoot from a seated eye level, not from the doorway. Turn on the lamps; open the blinds.
- **Phone settings:** clean the lens, use the 1× or 2× lens (not wide-angle for food), and turn on the grid. HDR is fine; filters are not.
- **People:** get permission from anyone recognisable, and no children's faces without a parent's OK.
- **Consistency:** shoot everything in one or two sessions, so the colours match.

## Avoid
- Stock photos (they make an independent cafe look like a chain)
- Text, logos or watermarks baked into images
- Screenshots of Instagram posts (low resolution and compressed)
- Dark, blurry or heavily filtered photos

## Preparing files (you do this)
1. Crop to the aspect ratio in the table.
2. Export JPG at quality 80–85, and keep each file under 1 MB. next/image creates WebP/AVIF and the right sizes automatically.
3. Name files clearly: `hero.jpg`, `interior-window.jpg`, `menu/cappuccino.jpg`.
4. Save to `public/images/` and write **alt text that describes what's in the photo**, e.g. "A cappuccino with leaf latte art on a marble table". Don't write "best coffee".
5. Put the real pixel `width` and `height` in config. They set the aspect ratio and prevent layout shift.
