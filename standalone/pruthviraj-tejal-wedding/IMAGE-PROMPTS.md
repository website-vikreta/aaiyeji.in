# Pruthviraj & Tejal · Image prompts

Only the prompts still to be generated live here. Once a set is delivered and wired into the page, its prompts are removed (the images themselves stay in `art-src/`).

**Look:** a warm Rajasthani mahal at golden hour: ivory marble, champagne gold, blush roses, burgundy silk. Every image must look like a real photograph taken by a person standing there (eye level, 35 mm lens), with real depth. No flat illustration, no cartoon, no plastic CGI look.

**Done and in use:** `doors`, `gate-outer`, `gate-inner`, `garden`, `garden-wide` (opening + hero); `inv-card`, `ganesh`, `card-frame` (invitation card); `carriage`, `fn-mehendi`, `fn-haldi`, `fn-shaadi` (events); `page-bg-desk.mp4` + `page-bg-mob.mp4` (background film from the events down); `mirror` (moments).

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
| 16 | `jharokha-card.png` | 1080×1920 (9:16) | the invitation card: a carved marble jharokha panel from the same palace as the doors, replacing the gold picture frame |

**Why the first try did not fit:** it came out as a flat 2D drawing. Everything else on the site is photoreal: carved ivory marble, real gold, real depth (the doors, the arch, the carriage, the mirror). This card has to look like a carved panel from that same palace wall, photographed straight on.

**Attach to Gemini:** your doors picture (`doors.png`) and the arch picture (`gate-outer.png`), so it copies their marble, gold and painted roses. You can also attach the elephant card you liked for the layout idea.

---

## 16. `jharokha-card.png` · Carved marble jharokha card (v2, photoreal)

```
PURPOSE
The main invitation card of a royal Rajasthani wedding website, shown full width on a phone.
The website writes the whole invitation (a small gold Ganesh, shloka, both names, parents, date, venue)
as real text in the plain centre of this image. Final size 1080 x 1920 pixels, portrait 9:16.

MATCH THE ATTACHED PICTURES
The attached door and arch pictures are from the same palace. Use EXACTLY their materials and light:
the same warm ivory Makrana marble with soft grey veins, the same hand-carved gold-leaf relief work,
the same small painted roses and vines on the marble, the same soft warm golden-hour light from the
upper left. This card must look like another carved panel from that palace wall, not a drawing.

LOOK
- PHOTOREAL. A real photograph of a carved marble wall panel, seen straight on, perfectly centred and
  left-right symmetric. Real relief: carved edges catch the light and cast small soft shadows.
- Marble: warm ivory (#F4ECDD to #EADFCB) with faint grey-beige veining.
- Gold: real burnished gold leaf on the carving (#C9A24A, highlights #F1D58A, shadows #8C6A24).
- Painted inlay (pietra dura / parchin kari, like on the arch): blush and soft rose roses (#E9B7B0,
  #C9566A), a few deep burgundy lotuses (#8E2236), sage leaves (#7E8F6A), set flush into the marble.

COMPOSITION (on the 1080 x 1920 canvas)
- OUTER BORDER: a carved gold moulding about 30 px wide all round the image, with a fine bead row.
- TOP (y = 30 to 420): a scalloped Mughal (cusped) arch carved in raised gold, spanning the panel,
  its inner edge reaching down to about y = 420 at the sides and y = 170 at the centre.
  In the two spandrels above the arch: painted rose vines inlaid in the marble, mirrored.
  At the arch's top centre: a small carved gold lotus finial, and hanging from it on a short gold chain
  a small real brass temple bell, ending at about y = 330.
- SIDES (x = 30 to 190 and x = 890 to 1050, from y = 420 to 1430): a slim carved gold pilaster on
  each side with a painted rose-and-lotus vine climbing it, mirrored.
- BOTTOM (y = 1430 to 1890): two small royal elephants carved in high relief from the same ivory marble,
  gilded on their ornaments: burgundy-painted velvet cloths (jhool) with gold borders, gold head
  ornaments, gold anklets and bell necklaces. They stand on a carved gold ledge at y = 1840, facing each
  other, trunks raised in greeting. Left elephant from x = 40 to 340, right one mirrored from x = 740
  to 1040. Between them a carved marble lotus with gold-tipped petals, centred at x = 540, y = 1730.
- CENTRE: x = 200 to 880, y = 440 to 1420 must be PLAIN, smooth, polished ivory marble: only the faintest
  veining, no carving, no flowers, no shading bands, no text. The text goes here and must read easily.

HARD RULES
- Photoreal 3D, never flat illustration, never a painting on paper, never cartoon.
- No text, no letters, no numbers, no Om or Swastik, nothing in the centre.
- No people, no deities, no background around the panel (the panel fills the whole canvas).
- No blue, no purple, no cold grey light.
- No watermark, no Gemini star.
- Ultra-detailed, print quality.
```
