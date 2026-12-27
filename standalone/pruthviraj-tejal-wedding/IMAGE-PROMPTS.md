# Pruthviraj & Tejal · Image prompts (Rajasthani royal set)

Only the prompts still to be generated live here. Once an image is delivered and wired into the page, its prompt is removed.

**New look (25 Dec 2026), from the client's poster:** Rajasthani royal, painted in soft watercolour and gouache on warm cream handmade paper. Ivory sandstone palaces with domed chhatris, a hill fort in the haze, magenta bougainvillea, saffron flags, maroon and deep green with gold. **No birds of any kind** (client asked: no peacocks, no parrots, no pigeons, nothing flying). It replaces the Rajput warrior set and the older marble set; their prompts are gone.

Client reference (attach it as the style reference to every prompt): `art-src/client/poster-reference.png`. 

## How to use

- Attach **two** images to every prompt: `art-src/client/poster-reference.png` (client style) and `art-src/vivah-card.png` (the approved vivah card, so the arch, stone colour and painting style match). Say "match the painting style, colours and stone of these images exactly".
- **Download the full-size image** (not a screenshot or the chat preview).
- Save into `art-src/` with the exact file name below, then tell me. I run `python3 art-src/prep.py` (it keys out the green and hides the Gemini mark).
- Generate in the order below: the arch first, because every other piece is sized to sit inside it.

## Palette (taken from the client poster)

| Role | Hex |
|---|---|
| Cream paper (main ground) | `#F3E3C3` |
| Paper light (sky near top) | `#FAF1DE` |
| Warm wash clouds | `#E8C9A0` |
| Ivory sandstone (palace) | `#E6D2B0` |
| Stone shadow | `#B89870` |
| Ink brown linework | `#6B4A2E` |
| Royal maroon (names colour) | `#7A1F2B` |
| Deep emerald green | `#1F5A3A` |
| Antique gold | `#C9A04A` |
| Gold light | `#E8C878` |
| Bougainvillea magenta | `#C2185B` |
| Bougainvillea pink | `#D63A6A` |
| Saffron flag | `#D9532B` |
| Marigold orange | `#E8891C` |
| Olive foliage | `#7C8A4A` |
| Hill haze | `#C9B48E` |

## Pending

| # | Save as | Aspect | Background | What it is |
|---|---|---|---|---|
| 1 | `art-src/vivah-vine.png` | 9:16 portrait | pure green `#00FF00` | one trailing bougainvillea vine that hangs down the outside of a pillar (I mirror it for the other pillar) |

### 1. `art-src/vivah-vine.png` · bougainvillea vine for the pillars

Attach: `art-src/client/poster-reference.png` and `art-src/vivah-arch.png` (copy the flowers already painted on this arch exactly: same petals, same leaves, same brush style)

```
PURPOSE
A single cut-out of a trailing bougainvillea vine for a Rajasthani wedding invitation website. On the "Vivah" card it
hangs from the top of a carved sandstone pillar (the capital) and trails down along the OUTSIDE edge of the pillar,
so the arch looks draped in flowers. Only one vine is painted; the website mirrors it for the second pillar.
It must look like it was painted by the same hand as the bougainvillea on the attached arch.

CANVAS
- Portrait, aspect ratio exactly 9:16 (for example 1536 x 2730 px). Highest resolution available.
- Background: flat pure chroma green #00FF00 (RGB 0,255,0), edge to edge.
- The vine is a narrow vertical shape: it uses only the middle 40% of the canvas width and runs from about 4% below
  the top edge down to about 88% of the height. Green margin all around it. Nothing touches the canvas edges.

STYLE AND MEDIUM
- Soft Rajasthani watercolour and gouache, exactly the bougainvillea in the attached vivah-arch.png: loose but clean
  petals, thin brown-green stems, gentle shading, fine ink brown #6B4A2E details on the leaves.
- Fresh, airy and natural, not stiff, not symmetric, not clip-art. Print quality, crisp edges.

SHAPE OF THE VINE, TOP TO BOTTOM
1. Top 0% to 15% of the vine: a full, rounded cluster of bougainvillea, as if resting on top of a pillar capital:
   about 12 to 15 flower bracts, magenta #C2185B and pink #D63A6A, with small olive leaves #7C8A4A and darker emerald
   leaf shadows #1F5A3A. The cluster is wider than the rest (about 40% of the canvas width).
2. 15% to 60%: from the cluster, two or three thin stems hang and twist gently downward, slightly curving left and
   right like a real creeper, never straight lines. Along them small groups of 2 to 4 flowers every so often, with
   leaves in between. The stems overlap a little where they cross.
3. 60% to 88%: the stems get thinner and lighter, fewer flowers, mostly leaves and small buds, ending in delicate
   tips with one or two tiny pink buds. One stem ends a little higher than the others so the bottom is uneven and
   natural.
- A couple of single loose petals drift beside the vine (only two or three, close to it, not scattered far).
- Overall the vine is fuller at the top and fades out towards the bottom.

PALETTE (use only these)
Bougainvillea magenta #C2185B · bougainvillea pink #D63A6A · light pink highlight #F3A6BF · olive leaf #7C8A4A ·
emerald leaf shadow #1F5A3A · stem brown-green #6B5A3A · ink brown #6B4A2E · tiny cream flower centres #F3E3C3 ·
green screen #00FF00 only as background.
Avoid: red roses, orange, yellow, blue, purple, neon pink, black outlines.

GREEN SCREEN RULES
- Everything except the vine and its few petals = flat pure #00FF00: no gradient, no texture, no paper grain,
  no shadow, no glow, no vignette.
- Crisp clean edges on every petal and leaf, no white or cream halo, no green reflection on the petals.

DO NOT
- No pillar, no stone, no arch, no wall, no pot, no ground, no trellis, no hanging bells or lamps.
- No birds of any kind, no butterflies, no insects, nothing flying except the two or three petals.
- No text, no letters, no numbers, no logo, no watermark, no Gemini star or sparkle mark, no signature.
- Not a garland, not a wreath, not a circle: one hanging vine.
- Nothing cropped by the canvas edges.

QUALITY
Ultra detailed, natural, delicate, print quality, matching the attached arch's flowers exactly, clean cut-out on
pure #00FF00.
```
