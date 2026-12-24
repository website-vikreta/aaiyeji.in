# Pruthviraj & Tejal · Image prompts

Only the prompts still to be generated live here. Once a set is delivered and wired into the page, its prompts are removed (the images themselves stay in `art-src/`).

**Look:** a warm Rajasthani mahal at golden hour: ivory marble, champagne gold, blush roses, burgundy silk. Every image must look like a real photograph taken by a person standing there (eye level, 35 mm lens), with real depth. No flat illustration, no cartoon, no plastic CGI look.

**Done and in use:** `doors`, `gate-outer`, `gate-inner`, `garden`, `garden-wide` (opening + hero); `doors-wide`, `gate-outer-wide`, `gate-inner-wide` (desktop opening); `arch-crown`, `arch-pillar`, `arch-base`, `ganesh` (invitation card, built from pieces; `jharokha-card` only gives the plain marble); `page-tile` (lace under the whole page); `carriage`, `fn-mehendi`, `fn-haldi`, `fn-shaadi` (events); `page-bg-desk.mp4` + `page-bg-mob.mp4` (background film behind the story); `mirror` (story); `venue-arch` (venue); `thanks-wide` (desktop page end); `ledge-tile`, `elephant`, `lotus`, `arch-crown-wide` (card pieces).

## How to use

- **Download the full-size image** (not a screenshot or the chat preview).
- Save into `art-src/` with the exact file name under each prompt, then tell me. I run `python3 art-src/prep.py`: it hides the Gemini sparkle and keys out the green.
- **Green screen `#00FF00`** for cutout layers. Nothing green in the art itself (leaves are sage, never bright green).

## Palette

| Role | Hex |
|---|---|
| Ivory marble | `#F6EFE3` |
| Marble shadow | `#E3D5C0` |
| Warm cream panel | `#F3E6CF` |
| Antique gold (main) | `#C9A24A` |
| Gold highlight | `#F1D58A` |
| Gold deep shadow | `#8C6A24` |
| Sky top (soft peach) | `#F5D9B8` |
| Sky at sun (glow) | `#FBE7C6` |
| Cloud rose | `#EBC3A6` |
| Bougainvillea red | `#A3263A` |
| Burgundy (also the names' colour) | `#6E1F2E` |
| Blush rose | `#E9B7B0` |
| Sage leaf | `#7E8F6A` |
| Cypress | `#3E5541` |
| Peacock blue-green | `#1F5E6B` |
| Lantern flame | `#FFC872` |

Avoid everywhere: cold blue, grey, purple, neon, black outlines, cartoon shading, heavy vignettes, lens flares, glow haze over the whole picture, watermarks.

## Pending

| # | File | Size | Used for |
|---|---|---|---|
| 35 | `wed-garland.png` | 21:9 | the wedding (Vivah) carriage only: a garland swag hanging across the top of its arch, so the wedding card looks dressed for the day |

**How:** attach `art-src/carriage.png` so the gold and roses match, then paste the prompt. Download full size, save as `art-src/wed-garland.png`. The page already has a slot for it: it appears on the Vivah carriage as soon as the file is processed.

---

## 35. `wed-garland.png` · Wedding garland swag for the Vivah carriage

```
PURPOSE
A festive Indian wedding garland that hangs across the top of a golden royal carriage on a wedding website, only on
the card for the wedding day. It sits over the top of the carriage's carved arch, so the garland must be ONE
symmetric swag with nothing behind it. Final size 21:9 ultra-wide.

MATCH THE ATTACHED PICTURE
Same antique gold, same blush and ivory roses, same green leaves, same warm light from the upper left as the
attached golden carriage.

WHAT IT IS
- A thick fresh marigold garland (genda phool) in deep saffron #E8871E and marigold yellow #F2B33D, woven with blush
  roses #E9B7B0, ivory roses #F6EFE3, small white jasmine buds and a few green mango leaves #4F6B3A.
- It hangs in THREE soft swags (a big one in the middle, a smaller one on each side), like a toran.
- At the top, where the swags meet, small round gold medallions #C9A24A with a ruby centre #A3263A.
- From the bottom of each swag hangs a short string of jasmine buds ending in a small brass bell #B8923F (5 strings).

COMPOSITION (21:9)
- Perfectly left-right symmetric, centred.
- The top line of the garland is a straight horizontal line at about 10% from the top, touching both side edges.
- The middle swag hangs lowest: its bottom at about 55% from the top. The bells end at about 85% from the top.
- Leave 3% of empty space at the left and right edges.

GREEN
Everything around the garland is ONE flat pure green #00FF00. No carriage, no wall, no shadow on the green.

HARD RULES
- Photoreal fresh flowers, real brass, real depth, sharp focus.
- No carriage, no arch, no text, no rangoli, no diyas, no people.
- No blue, purple or grey cast; no green except the flat green screen and the real leaves (leaves must be a dark
  natural green #4F6B3A, clearly different from the screen green).
- No watermark, no Gemini star.
```
