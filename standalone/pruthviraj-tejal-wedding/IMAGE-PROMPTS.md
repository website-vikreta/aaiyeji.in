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

## Invitation card (WhatsApp, 9:16) · `art-src/card-art.png`

The still card the family forwards next to the link (recipe: `.ai/standards/invitation-card.md`). **Art only, no text.** The centre is left as empty paper, and I set all the Hindi text on top in the invite's own font, so nothing gets misspelt. The layout follows the reference the user picked (`art-src/client/card-reference.png`): hanging flowers in the top corners, a big calm middle, and a pavilion with the couple at the bottom centre between large flowers. The look is moved to our Rajasthani royal theme.

**How to generate:**
- Attach `art-src/client/card-reference.png` and say "use this layout and composition, but paint it in the style and colours described".
- If Gemini allows a second image, also attach `art-src/client/poster-reference.png` for the colours.
- Ask for 9:16 portrait at the highest resolution. Download the full-size image (not a screenshot). Save it as `art-src/card-art.png`.
- If it writes any letters at all, regenerate with "remove all text".

### Prompt

A royal Rajasthani wedding invitation card background, 9:16 portrait (1080×1920 or larger), premium printed-card quality. Hand-painted watercolour and gouache in the soft style of a modern Indian wedding card illustration, with fine gold detailing. Follow the attached reference image for the LAYOUT ONLY: flowers hanging from the top corners, a very large empty middle, and a domed pavilion with the bride and groom at the bottom centre, between big flowers in both bottom corners. Repaint everything in the Rajasthani royal theme described below. There is NO TEXT anywhere.

BACKGROUND (whole card):
- Warm cream handmade paper, #F6EAD2 in the middle to #F1DFC0 near the edges, with a fine paper fibre texture.
- Over it, a very faint tone-on-tone mandala and paisley line pattern (like the reference), in a slightly darker cream #EAD5B3 at about 35% strength. It is barely visible and must never compete with text.
- A soft warm glow, peach-gold #F7DDB5, behind the middle of the card.
- No border, no frame, no gold rule, no box. The art bleeds off the edges.

TOP CORNERS (top 25% of the height, left and right only):
- In each top corner, a lush cascade of magenta bougainvillea (#C2185B, #D63A6A, with a few paler pink #E98AA8 bracts) and small marigolds (#E8891C, #F2B33D), with deep green leaves #3F6B3A and fine tendrils.
- The cascades hang down the outer edges to about 25-28% of the height, thinning out as they fall. A few loose petals drift inward.
- Mirror them roughly, but not exactly, so they look natural.
- From the top edge between the two cascades, hang one thin marigold toran with green mango leaves #5E7A3A, gently dipping. It stays light and does not reach below 8% of the height.
- The top centre (from 8% to 30% of the height, in the middle 60% of the width) stays clear paper: an Om and the Ganesh line will be set there.

MIDDLE (from 28% to 66% of the height):
- EMPTY. Only the faint paper pattern and the soft glow. No objects, no flowers, no lines, no shapes. This is where the names, the dates and the venue go.

BOTTOM CENTRE (from 64% to 100% of the height, the middle 55% of the width):
- A Rajasthani sandstone chhatri pavilion, seen straight on, like the reference pavilion but Rajput in style:
  - a central onion dome with a gold kalash finial, two small side domes
  - a cusped (scalloped) arch, slender carved pillars, a small jharokha cornice
  - ivory sandstone #E6D2B0 with shadow #B89870 and gold leaf #C9A04A trim
  - the inside of the arch is a warm soft maroon #7A1F2B wash, darker under the dome
  - bougainvillea and a few marigold garlands wrap the top corners of the pavilion
- Under the arch, standing on a low step, the bride and groom, painted in soft watercolour, faces gentle and lovely, looking at each other, holding hands, full figures about 22% of the card height:
  - **Groom:** ivory and gold sherwani with fine zari buttons, a maroon and saffron Rajasthani safa (turban) with a gold kalgi brooch and a short tail, a maroon dupatta over one shoulder, an ivory churidar, mojari shoes, a short neat beard.
  - **Bride:** a deep maroon #7A1F2B and red Rajputi poshak lehenga with heavy gold zari borders, an odhni (veil) over her head edged in gold gota, a Rajput borla on the forehead, a nath, gold jewellery, a mehndi on the hands.
  - Painterly, not photographic. No real person's likeness.
- Two small brass diyas with soft flames on the step, one on each side of the couple.
- Scattered rose petals on the step.

BOTTOM CORNERS (bottom 30% of the height, left and right):
- Large lush flowers rising from the bottom corners, like the reference: big full roses and peonies in deep rose #C2335A, blush #F2B6C1 and soft pink #E98AA8, a few pink lotuses with lotus pads in sage green #8FA77A, and magenta bougainvillea sprays.
- They are biggest at the very corners and get smaller towards the pavilion. They overlap the pavilion base a little, so it all feels like one garden.
- A few marigold heads tucked in for the Rajasthani warmth.
- The bottom edge is full of flowers and leaves, no hard ground line.

PALETTE: paper cream #F6EAD2, pattern cream #EAD5B3, glow peach-gold #F7DDB5, royal maroon #7A1F2B, kesariya saffron #E8891C, marigold yellow #F2B33D, antique gold #C9A04A, ivory sandstone #E6D2B0, stone shadow #B89870, bougainvillea magenta #C2185B, rose pink #D63A6A, blush #F2B6C1, leaf green #3F6B3A, sage #8FA77A.
Avoid: blue, purple, neon, pure white, black outlines, cold grey, a brown pavilion interior (use maroon), photo realism, a glossy 3D look, digital-looking gradients.

STYLE AND LIGHT: soft wet-on-wet watercolour with crisp gouache details on the pavilion and the clothes, fine gold leaf highlights, and gentle warm light from the upper left. Calm, royal, romantic and festive. Keep the same delicate quality as the reference: airy, lots of breathing room, and the flowers richly detailed.

TEXT: NONE. No letters, words, numbers, monograms, initials or symbols in any script. Do not draw any calligraphy or fake text in the empty areas. The text will be added later.

COMPOSITION RULES:
- 9:16 portrait, full bleed, no border.
- Keep the top centre (8-30% of the height) and the whole middle (28-66%) completely empty paper.
- The couple and the pavilion are centred left to right. Nothing important within 3% of any edge.
- Left and right balanced, but not a mechanical mirror.
- No birds, no peacocks, no animals, no other people, no deity figures.
- No watermark, no Gemini star, no signature, no logo, no frame, no photo, no modern objects.

QUALITY: ultra detailed, sharp, highest resolution available, premium wedding card illustration, clean edges on the flowers and the pavilion, consistent watercolour style across the whole card.
