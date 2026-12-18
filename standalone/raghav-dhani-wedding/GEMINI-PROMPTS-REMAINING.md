# Gemini prompts: remaining 20 images

For the South Indian temple wedding invite. The hero, doors, garden, finale and gold-dust layers are already done. These 20 files are what's left.

## Before you start

1. **Style reference.** Attach your finished hero image (the couple walking to the gopuram) to every prompt and add:
   > Match the art style, line weight and colour palette of the attached image exactly.
2. **Magenta means cut-out.** Wherever a prompt says `#FF00FF`, I remove that colour later to get transparency. Never ask Gemini for "transparent".
3. **Output.** Save each file with the exact filename shown. Use PNG at the highest resolution Gemini gives.

## Style anchor (paste at the start of every prompt)

> **[anchor]** Soft hand-painted gouache illustration for a South Indian temple wedding invitation, warm blush-peach, terracotta sandstone, antique gold, sage-green and kumkum maroon palette, gentle painterly texture, fine gold detailing, no text, no letters, no watermark.

---

## Intro (2)

**1. `scroll-rod.png`**: 3:1, `#FF00FF` background
> [anchor] One horizontal rolled-parchment scroll rod, straight-on and centred: a rolled cream paper cylinder with polished antique-gold lotus-bud finials at both ends, a red kumkum thread tied in a small bow at the centre. No perspective. Plain flat #FF00FF background.

**2. `gold-coin-ganesha.png`**: 1:1, `#FF00FF` background
> [anchor] A round antique-gold coin seal, front view, with a seated Lord Ganesha embossed in relief, a beaded rim and a thin ring of tiny lotus petals, warm soft highlight. No text. Plain flat #FF00FF background.

## Invite section (3)

**3. `arch-frame.png`**: 3:4, `#FF00FF` outside, flat blush `#F8E4D6` inside
> [anchor] A tall cusped Indian arch frame, front view, perfectly symmetrical: a thin antique-gold border with fine filigree, tiny lotus and kolam motifs along the cusps, a small finial at the top. The area inside the arch is flat blush-peach #F8E4D6. Everything outside the frame is flat #FF00FF.

**4. `ganesh-line.png`**: 1:1, `#FF00FF` background
> [anchor] A small delicate gold line-art icon of Lord Ganesha seated, single-weight antique-gold outline with a few tiny dots, minimal, like a foil-stamped emblem. Plain flat #FF00FF background.

**5. `skyline-strip.png`**: 6:1, `#FF00FF` background
> [anchor] A wide horizontal strip: the silhouette of a South Indian temple town in flat antique gold: several tiered gopurams of different heights, kalasam finials, small shrine roofs, a tank wall. The bottom edge is perfectly straight and level. Gold on plain flat #FF00FF.

## Celebrations (6)

All four scenes are 4:5. Each is an arched window with a **cusped arch edge**, the couple in 3/4 view with warm, gentle faces. The area **outside the arch is flat `#FF00FF`**.

**6. `fn-nalangu.png`**: Nalangu & Haldi
> [anchor] A cusped arch window framed with yellow marigold and jasmine garlands. Inside: a South Indian bride and groom seated on a wooden swing, laughing, in turmeric-yellow and ivory silk, applying haldi on each other's cheeks. Brass pots of turmeric, banana leaves, rose petals in the air, warm morning light. Outside the arch flat #FF00FF.

**7. `fn-sangeet.png`**: Mehendi & Sangeet
> [anchor] A cusped arch with hanging brass lanterns and fairy lights. Inside: the couple dancing, bride in emerald-green silk half-saree with gold border, groom in cream silk kurta with a maroon angavastram; musicians with veena and mridangam at the edges; deep indigo evening sky with a lit gopuram far behind, kuthuvilakku lamps on the floor. Outside the arch flat #FF00FF.

**8. `fn-muhurtham.png`**: Muhurtham
> [anchor] A cusped arch with a marigold-and-jasmine canopy. Inside: the couple seated side by side before the sacred fire (homam) under a banana-plant and jasmine mandap, bride in red-and-gold Kanjeevaram silk with temple jewellery, groom in white veshti with gold border, a priest's hand pouring ghee, petals falling, brass vessels and a thali. Golden light. Outside the arch flat #FF00FF.

**9. `fn-reception.png`**: Reception
> [anchor] A cusped arch with warm string lights. Inside: the couple standing with joined hands, bride in a rose-gold Kanjeevaram silk saree, groom in a deep maroon bandhgala; a lit gopuram and soft fireworks in a dark-blue night sky behind, a lotus pond in front with floating diyas. Outside the arch flat #FF00FF.

**10. `event-frame.png`**: 4:5, `#FF00FF` outside, flat `#5C1A1B` inside
> [anchor] A rectangular ornate border frame, front view, in carved antique gold: a continuous lotus-and-vine pattern along all four sides, small flowers at the corners. The area inside is flat deep kumkum maroon #5C1A1B with no pattern. Outside the frame flat #FF00FF.

**11. `event-crown.png`**: 4:1, `#FF00FF` background
> [anchor] A gold carved temple crest to sit above the frame: a lotus in the centre flanked by two facing peacocks, scrollwork wings extending left and right and tapering. Front view, symmetrical. Plain flat #FF00FF background.

## Gallery (6)

**12–17. `p1.png` … `p6.png`**: 3:4. Use the couple's real photos if you have them. Otherwise generate placeholders, attaching a reference photo so the same two faces appear every time. (These are photographs, so they don't use the anchor.)

> Candid wedding-shoot photograph of a South Indian couple (groom in cream shirt and white veshti with gold border, bride in Kanjeevaram silk saree with a jasmine gajra), warm golden light, shallow depth of field.

One variant per file:

| File | Scene |
|---|---|
| `p1.png` | walking hand in hand at a temple |
| `p2.png` | forehead touch at sunset by the sea |
| `p3.png` | laughing in a Chettinad courtyard |
| `p4.png` | close-up of hands with rings |
| `p5.png` | black-and-white portrait |
| `p6.png` | under a temple corridor with lamps |

## Ambient (3)

**18. `petals.png`**: 4:1 sprite sheet, `#FF00FF` background
> [anchor] Four separate small items in a row with clear space between them: an orange marigold petal, a white jasmine flower, a pink rose petal, a green mango leaf. Each crisp, isolated, same scale. Plain flat #FF00FF background.

**19. `paper.png`**: 1:1, seamless tile (no anchor)
> Seamless tileable paper texture in warm blush-peach (#F8E4D6) with very faint, widely spaced tiny gold-ink kolam dots and small lotus sprigs, extremely subtle, no border, no vignette.

**20. `icon.png`**: 1:1
> [anchor] App icon: a deep kumkum-maroon rounded square with a centred antique-gold lotus, symmetrical, flat, no text.

---

## Checklist

| # | File | Needs magenta cut-out |
|---|---|---|
| 1 | `scroll-rod.png` | yes |
| 2 | `gold-coin-ganesha.png` | yes |
| 3 | `arch-frame.png` | yes (outside only) |
| 4 | `ganesh-line.png` | yes |
| 5 | `skyline-strip.png` | yes |
| 6–9 | `fn-nalangu`, `fn-sangeet`, `fn-muhurtham`, `fn-reception` | yes (outside the arch) |
| 10 | `event-frame.png` | yes (outside only) |
| 11 | `event-crown.png` | yes |
| 12–17 | `p1`–`p6` | no |
| 18 | `petals.png` | yes |
| 19 | `paper.png` | no |
| 20 | `icon.png` | no |

**Do first:** 1, 2 and the four event scenes (6–9). They change the look the most. Send those as soon as they're ready and I'll wire them in.

**Optional, skip if short on time:** a new `toran-top` and `toran-corners` (the current garland works), and couple-lift layers for the event cards.
