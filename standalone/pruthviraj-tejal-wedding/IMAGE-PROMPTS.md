# Pruthviraj & Tejal · Image prompts

Only the prompts still to be generated live here. Once a set is delivered and wired into the page, its prompts are removed (the images themselves stay in `art-src/`).

**Look:** a warm Rajasthani mahal at golden hour: ivory marble, champagne gold, blush roses, burgundy silk. Every image must look like a real photograph taken by a person standing there (eye level, 35 mm lens), with real depth. No flat illustration, no cartoon, no plastic CGI look.

**Done and in use:** `doors`, `gate-outer`, `gate-inner`, `garden`, `garden-wide` (opening + hero); `doors-wide`, `gate-outer-wide`, `gate-inner-wide` (desktop opening); `arch-crown`, `arch-pillar`, `arch-base`, `ganesh` (invitation card, built from pieces; `jharokha-card` only gives the plain marble); `page-tile` (lace under the whole page); `carriage`, `fn-mehendi`, `fn-haldi`, `fn-shaadi` (events); `page-bg-desk.mp4` + `page-bg-mob.mp4` (background film behind the story); `mirror` (story).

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
| 29 | `thanks-wide.png` | 21:9 | desktop thank-you: the end of the page (today it reuses the hero garden) |

**How:** attach `art-src/garden-wide.png` so it is the same palace garden, then paste the prompt. Download full size.

---

## 29. `thanks-wide.png` · The same garden at dusk, lamps lit (desktop page end)

```
PURPOSE
The last picture of a royal Rajasthani wedding website on a desktop screen, under the "Thank you" text. It must
be the SAME palace garden as the attached picture, a little later in the evening, so the page ends where it began
but feels like the celebration has started. Final size 21:9 ultra-wide landscape.

MATCH THE ATTACHED PICTURE
Same palace at the far end, same long water channel with fountains down the centre, same cypress rows, same two
domed chhatris on the left and right edges, same peacocks on the balustrades, same marble steps and fountain
basin in the foreground, same camera position (eye level, 35 mm, perfectly centred, symmetric).

WHAT CHANGES (dusk, celebration)
- Light: just after sunset. Sky soft peach #F5D9B8 at the horizon fading to warm rose #EBC3A6 and then to a very
  light dusk lilac-free warm grey-peach at the top. No blue, no purple.
- Every brass lantern on the steps and balustrades is lit with a warm flame #FFC872, soft glow on the marble.
- Small clay diyas with flames line both edges of the water channel all the way to the palace, their reflections
  shimmering in the water.
- The palace windows glow warm gold from inside.
- Strings of marigold and rose garlands hang between the chhatri pillars.
- Scattered red and blush rose petals on the steps and floating in the fountain basin.

COMPOSITION (21:9)
- The TOP 35% of the image is calm sky only (the page's text fades into it): no birds, no fireworks, no lanterns
  in the sky, nothing that would sit behind words.
- The palace sits at about 45% from the top, centred.
- The fountain basin at the bottom centre, cut by the bottom edge.

COLOURS
Ivory marble #F6EFE3, marble shadow #E3D5C0, gold #C9A24A, lantern flame #FFC872, bougainvillea #A3263A,
blush rose #E9B7B0, cypress #3E5541, sage #7E8F6A, sky #F5D9B8 / #EBC3A6.

HARD RULES
- Photoreal, real depth, like a photograph taken by a person standing there.
- No people, no text, no letters, no fireworks, no lens flare, no haze over the whole picture, no vignette.
- No blue, no purple, no cold grey.
- No watermark, no Gemini star.
```
