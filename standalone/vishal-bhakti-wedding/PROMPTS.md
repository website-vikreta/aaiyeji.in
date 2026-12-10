# GPT Image Prompts — Vishal & Bhakti Carpet Walk

Mobile-first. Every layer is composed for a **portrait phone (9:19.5)** first; desktop reuses
the same layers, because separate transparent plates re-compose for any aspect ratio
(colonnades slide outward, sky widens). Only the sky needs a separate desktop file.

## How to generate

1. Use **one ChatGPT chat** for all 7 images so style stays consistent.
2. First message: attach `reference/originals/gate-frame.jpg` + `reference/originals/door-left.jpg`
   and say: *"This is the visual style for a wedding invitation series. Match this exact
   illustration style, line quality, and colour palette in every image I ask for next."*
3. Then paste prompts below **in order** (sky first, it anchors the light).
4. Download as **PNG**. Transparent layers: ask "transparent background PNG".
   If transparency fails → regenerate with "flat solid pure blue #0047FF background, no shadow
   on background" (blue does not appear anywhere in the palette, so keying is clean).
5. Upscale every output **2× (Real-ESRGAN / Topaz / upscayl)** before handing over. GPT max is
   1536px; we need ~2048–3072 on the long edge.

## Shared rules (already embedded in each prompt)

- Style: hand-painted Indian miniature meets soft gouache watercolour, fine ink outlines,
  gold-leaf highlights. Same as gate artwork.
- Palette: deep teak `#23140C`, kumkum red `#8B1A1E`, antique gold `#B8893A`,
  parchment ivory `#FBF3E4`, marigold `#E8892B`, leaf green `#3D5229`, lotus pink accents.
- Culture: **Maharashtrian** wedding — marigold + mango-leaf torans, banana plants flanking
  the mandap, brass samai lamps, kalash with coconut, Paithani peacock/lotus border motifs.
- Light: warm golden hour. Single key light = glow from mandap at the back centre. Rim light
  on everything facing centre.
- Perspective: **one-point**, vanishing point at horizontal centre, **58% down from top**
  (mobile eye level). Every layer must respect this.
- No people, no text, no letters, no watermark, no signature, no frame/border.

---

## 1. Sky / far backdrop (OPAQUE) — mobile

Size: **1024×1536 (portrait)**. Upscale → 2048×3072.

```
Hand-painted Indian miniature style with soft gouache watercolour washes, fine ink outlines and subtle gold-leaf highlights. Portrait composition for a mobile phone screen.

A far background for a Maharashtrian wedding venue at golden hour: a warm peach-to-apricot sunset sky with soft layered clouds edged in gold, low sun glow centred horizontally at 55% down from the top. Below it, a distant silhouette line of soft hazy trees (mango and coconut palms) and faint domed chhatri pavilions, very low contrast, atmospheric perspective, dissolving into warm haze. Faint floating dust motes catching light.

The lower 40% of the image is a soft hazy warm ivory ground plane fading to the horizon, completely empty — no carpet, no objects, no pillars. Nothing in the centre column; keep the middle third calm and simple because other layers will sit on top.

Palette strictly: parchment ivory #FBF3E4, apricot, marigold #E8892B glow, antique gold #B8893A highlights, muted sage green #3D5229 for trees at low saturation. No blue sky. No people, no text, no border, no watermark.
```

## 1b. Sky / far backdrop (OPAQUE) — desktop

Size: **1536×1024 (landscape)**. Upscale → 3072×2048.
Prompt: same as #1, replace *"Portrait composition for a mobile phone screen"* with
*"Wide landscape composition, horizon and sun glow at exact horizontal centre, 58% down from top; extend the tree line and pavilions to both sides symmetrically"*.

---

## 2. Mandap (TRANSPARENT) — the destination

Size: **1024×1536 (portrait)**. Upscale → 2048×3072. Used on mobile + desktop.

```
Hand-painted Indian miniature style with soft gouache watercolour washes, fine ink outlines and gold-leaf highlights. Isolated object on a transparent background, PNG.

A traditional Maharashtrian wedding mandap seen straight-on from the front, perfectly symmetrical, centred. Four carved ivory-and-gold pillars wrapped in spiralling orange and yellow marigold garlands with mango leaves. A domed canopy top with a gold kalash finial, draped with sheer ivory curtains tied back with marigold ropes. A thick marigold and mango-leaf toran with small brass bells hangs across the front.

Inside: a low wooden chowrang platform with a red silk cloth with gold Paithani border, a brass kalash with coconut and mango leaves, two tall brass samai oil lamps lit with small flames on either side. Three shallow ivory marble steps lead up to the platform, decorated with scattered rose and marigold petals.

Two tall banana plants with fresh green leaves flank the mandap left and right, inside the image bounds. Warm golden glow emanates from inside the mandap (this is the main light source of the scene). Bottom edge of the steps sits at the very bottom of the image.

Palette: ivory #FBF3E4, antique gold #B8893A, marigold #E8892B, kumkum red #8B1A1E, leaf green #3D5229, deep teak #23140C for shadows. Everything outside the mandap and banana plants is fully transparent. No ground shadow, no floor, no sky, no people, no text, no watermark.
```

---

## 3. Colonnade — LEFT side (TRANSPARENT)

Size: **1024×1536 (portrait)**. Upscale → 2048×3072.
Code mirrors this for the right side, and repeats it at several depths, so it must look good
both small (far) and large (near).

```
Hand-painted Indian miniature style with soft gouache watercolour washes, fine ink outlines and gold-leaf highlights. Isolated object on a transparent background, PNG.

The LEFT side of a wedding aisle, seen in one-point perspective: a single carved ivory marble pillar with gold capital, standing on a square plinth, wrapped in a spiralling garland of orange and yellow marigolds. From its capital, half of a scalloped cusped Mughal arch curves toward the right edge of the image and is cut off cleanly there. A brass jharokha lantern with glowing amber glass hangs on a chain from the arch. At the pillar base: a large brass urlī bowl with floating pink lotuses and a small lit diya, and a gold pot of pink and white flowers.

The pillar occupies the left 45% of the image; the right 55% is fully transparent except the arch curve. Light comes from the right (from the centre of the aisle): warm rim light on the right faces of the pillar, soft shadow on the left faces.

Palette: ivory #FBF3E4, antique gold #B8893A, marigold #E8892B, kumkum red #8B1A1E accents, leaf green #3D5229, deep teak #23140C shadows. No floor, no carpet, no sky, no background. No people, no text, no watermark.
```

---

## 4. Foreground framing arch — LEFT half (TRANSPARENT)

Size: **1024×1536 (portrait)**. Upscale → 2048×3072.
The closest layer — it passes the camera first and leaves frame. Mirrored for right.

```
Hand-painted Indian miniature style with soft gouache watercolour washes, fine ink outlines and gold-leaf highlights. Isolated object on a transparent background, PNG.

Extreme close foreground element: the LEFT half of a grand carved entrance arch, very large and close to the viewer. A thick ornate carved teak-and-gold pillar fills the left 30% of the image from top to bottom, with carved peacock and lotus Paithani motifs. From the top, a heavy scalloped arch curves to the right edge and is cut cleanly there. Hanging from the arch: a long dense marigold string and mango-leaf toran, and one large brass bell in the upper middle.

Slightly soft focus (shallow depth of field, close to camera), warm rim light on the inner edge facing the right. Darker, richer tones than the rest of the scene to create depth.

Palette: deep teak #23140C, antique gold #B8893A, marigold #E8892B, kumkum red #8B1A1E, leaf green #3D5229. Everything else fully transparent. No floor, no background, no people, no text, no watermark.
```

---

## 5. Hanging garland canopy (TRANSPARENT) — optional, if SVG toran not enough

Size: **1536×1024 (landscape)**. Upscale → 3072×2048.

```
Hand-painted Indian miniature style with soft gouache watercolour washes, fine ink outlines and gold-leaf highlights. Isolated object on a transparent background, PNG.

An overhead decoration seen from below in perspective: several draped swags of orange and yellow marigold strings and pink rose strings hanging in graceful catenary curves across the full width, with small brass bells and mango-leaf clusters at each low point. Occupies the top 45% of the image only; bottom 55% fully transparent. Warm light from below centre.

Palette: marigold #E8892B, yellow, rose pink, leaf green #3D5229, antique gold #B8893A. No ceiling, no background, no people, no text, no watermark.
```

---

## 6. Venue — Om Sai Banquet Hall (TRANSPARENT)

Size: **1024×1536 (portrait)**. Upscale → 2048×3072. Shown inside the venue card.

```
Hand-painted Indian miniature style with soft gouache watercolour washes, fine ink outlines and gold-leaf highlights. Isolated illustration on a transparent background, PNG. Portrait composition.

The front entrance of an elegant Indian banquet hall decorated for a Maharashtrian wedding, at dusk with warm interior light glowing through the doorway and windows. Ivory facade with gold trim, a central arched entrance with a large marigold and mango-leaf toran, sheer ivory drapes, two brass samai lamps lit on either side of the steps, a welcome rangoli in red, marigold and white on the ground in front, potted banana plants at the entrance, strings of warm fairy lights along the roofline.

Vignetted soft-edged composition that fades naturally into transparency at the edges (watercolour bleed), no hard rectangle. No readable signboard text, no letters, no people, no watermark.

Palette: ivory #FBF3E4, antique gold #B8893A, marigold #E8892B, kumkum red #8B1A1E, leaf green #3D5229, deep teak #23140C.
```

---

## 7. Lotus pond footer (TRANSPARENT) — only if footer scene is kept

Size: **1024×1536 (portrait)**. Upscale → 2048×3072.

```
Hand-painted Indian miniature style with soft gouache watercolour washes, fine ink outlines and gold-leaf highlights. Isolated illustration on a transparent background, PNG. Portrait composition.

A calm lotus pond at twilight occupying the bottom 50% of the image: pink and white lotuses in bloom, round lily pads, small floating brass diyas with lit flames reflected in still water, gentle ripples. A carved ivory lattice balustrade runs behind the pond. Top 50% fully transparent; the top edge of the balustrade fades softly into transparency.

Palette: lotus pink, ivory #FBF3E4, antique gold #B8893A, leaf green #3D5229, deep teak #23140C water shadows, warm marigold #E8892B flame glow. No people, no text, no watermark.
```

---

## Delivery checklist

| # | File name | Size after upscale | Alpha |
|---|---|---|---|
| 1 | `walk-sky-mobile.png` | 2048×3072 | no |
| 1b | `walk-sky-desktop.png` | 3072×2048 | no |
| 2 | `walk-mandap.png` | 2048×3072 | yes |
| 3 | `walk-colonnade-left.png` | 2048×3072 | yes |
| 4 | `walk-arch-fg-left.png` | 2048×3072 | yes |
| 5 | `walk-garland-canopy.png` (optional) | 3072×2048 | yes |
| 6 | `venue-hall.png` | 2048×3072 | yes |
| 7 | `footer-lotus-pond.png` (optional) | 2048×3072 | yes |

Drop them in `reference/originals/walk/`. Build step converts to WebP at 1080w (mobile) and
2048w (desktop) — target ≤ 250 KB each.

---

# Round 2 — Desktop gap fillers & seam covers

Same chat setup: attach `reference/originals/walk/walk-mandap.png` and
`reference/originals/walk/walk-colonnade-left.png` first and say *"Match this exact style for
the next images."* Save into `reference/originals/walk/` with the names below, then run
`node scripts/convert-walk.mjs`.

## 8. Wide lotus pond (TRANSPARENT) — `footer-pond-wide.png`, 1536×1024
Fixes: desktop closing frame cut off at the bottom.
```
Hand-painted Indian miniature style with soft gouache watercolour washes, fine ink outlines and gold-leaf highlights. Isolated illustration on a transparent background, PNG, wide landscape 1536x1024.

A wide, shallow lotus pond seen from just above water level, spanning the full width edge to edge: pink and white lotuses in bloom concentrated toward the left and right edges, round lily pads, five small floating brass diyas with lit flames and warm reflections, gentle ripples. The centre third has only calm reflective water and a few lily pads so text can sit above it. The pond occupies only the bottom 40% of the image. The top edge of the water fades softly into full transparency like a watercolour bleed — no balustrade, no wall, no hard horizon line. Top 60% fully transparent.

Palette: lotus pink, ivory #FBF3E4, antique gold #B8893A, leaf green #3D5229, deep teak #23140C water shadows, marigold #E8892B flame glow. No people, no text, no watermark.
```

## 9. Mandap side cluster, LEFT (TRANSPARENT) — `walk-mandap-side-left.png`, 1024×1536
Fixes: empty sky beside the mandap on wide screens at the end of the walk (mirrored for right).
```
Hand-painted Indian miniature style with soft gouache watercolour washes, fine ink outlines and gold-leaf highlights. Isolated object on a transparent background, PNG, portrait 1024x1536.

A decorative cluster that stands to the LEFT of a wedding mandap, front-facing: a tall lush banana plant with broad green leaves at the back, in front of it a tall five-tiered brass samai oil lamp with all wicks lit, a large brass urli bowl with floating pink lotuses at its foot, and a tall gold pot overflowing with orange marigolds, pink roses and white jasmine. A loose marigold garland drapes from the banana leaves toward the right edge. Everything stands on one shared base line at the very bottom of the image; the right edge stays mostly open. Warm golden light from the right.

Palette: leaf green #3D5229, antique gold #B8893A, marigold #E8892B, kumkum red #8B1A1E, lotus pink, ivory #FBF3E4, deep teak #23140C shadows. No floor, no background, no people, no text, no watermark.
```

## 10. Keystone flower cluster (TRANSPARENT) — `walk-keystone-bouquet.png`, 1024×1024
Fixes: the visible join at the centre top where the two arch halves meet.
```
Hand-painted Indian miniature style with soft gouache watercolour washes, fine ink outlines and gold-leaf highlights. Isolated object on a transparent background, PNG, square 1024x1024.

A front-facing hanging floral ornament for the centre of a wedding arch: a dense round cluster of orange and yellow marigolds with red roses and white jasmine, ringed with fresh mango leaves fanning outward, crowned by a small gold lotus medallion, with three short strings of marigolds hanging below ending in small brass bells. Perfectly symmetrical, centred, viewed straight-on. Warm golden light from below.

Palette: marigold #E8892B, yellow, rose red #8B1A1E, jasmine white, leaf green #3D5229, antique gold #B8893A. Everything else fully transparent. No background, no people, no text, no watermark.
```

## 11. Capital bouquet (TRANSPARENT) — `walk-capital-bouquet.png`, 1024×1024
Fixes: any remaining hard edge where the garland meets a pillar capital.
```
Hand-painted Indian miniature style with soft gouache watercolour washes, fine ink outlines and gold-leaf highlights. Isolated object on a transparent background, PNG, square 1024x1024.

A front-facing flower bouquet tied to the top of a pillar: a fan of mango leaves at the back, a full bunch of orange marigolds, pink roses and white tuberose in front, tied with a red-and-gold mauli thread bow with two short tassels hanging down. Compact, slightly wider than tall, centred, viewed straight-on. Warm rim light from the right.

Palette: marigold #E8892B, rose pink, ivory white, leaf green #3D5229, kumkum red #8B1A1E thread, antique gold #B8893A. Everything else fully transparent. No background, no people, no text, no watermark.
```

---

# Round 3 — Social preview (OG) images & printable invite

Generated files: `reference/og/og-mr.png`, `reference/og/og-en.png` (1734×907).
Shipped as `og-mr.jpg` / `og-en.jpg` (1200×630) in aaiyeji `standalone/vishal-bhakti-wedding/public/`.

## 12. OG image, Marathi — `og-mr.png`, 1536×1024 (cropped to 1200×630)

```
A wide 1200x630 wedding invitation social preview image, Maharashtrian traditional style, soft dreamy painterly illustration.

Centre: an opened royal paper scroll (farman) on carved teak rollers with gold end-caps, a red-and-yellow mauli thread tassel hanging from the top roller. Cream parchment with a thin Paithani border band (kumkum red with gold lozenge motif) at top and bottom and a double gold inner rule.

Text on the scroll, in elegant Marathi Devanagari calligraphy, deep maroon (#8B1A1E), perfectly spelled, centred, in this order:
"॥ श्री गणेशाय नमः ॥" (small)
"शुभविवाह" (small, gold, spaced)
"विशाल & भक्ती" (large, the main focus)
"२६ – २७ डिसेंबर २०२६" (small)
"ओम साई बँक्वेट हॉल, फलटण–बारामती रस्ता" (small italic)
A small gold Ganesha emblem above the text.

Background: a softly blurred wedding aisle with marigold-wrapped white pillars, marigold torans with brass bells, banana leaves and brass samai lamps, a red carpet leading to a mandap, warm peach-gold sunset light, light drifting fog at the floor, a few falling rose petals.

Keep the scroll and text within the central 60% (safe area for cropping). Muted, warm, elegant palette; background low-contrast so the scroll stands out. No people, no watermark, no extra text, no English.
```

## 13. OG image, English — `og-en.png`, 1536×1024 (cropped to 1200×630)

```
A wide 1200x630 wedding invitation social preview image, Maharashtrian traditional style, soft dreamy painterly illustration.

Centre: an opened royal paper scroll (farman) on carved teak rollers with gold end-caps, a red-and-yellow mauli thread tassel hanging from the top roller. Cream parchment with a thin Paithani border band (kumkum red with gold lozenge motif) at top and bottom and a double gold inner rule.

Text on the scroll, deep maroon (#8B1A1E), perfectly spelled, centred, in this order:
"|| Shree Ganeshay Namah ||" (small, classic serif)
"WEDDING INVITATION" (small engraved Roman capitals, gold, wide letter-spacing)
"Vishal & Bhakti" (large elegant serif like Cormorant Garamond, the "&" in a flowing script)
"26 – 27 DECEMBER 2026" (small engraved capitals)
"Om Sai Banquet Hall, Phaltan–Baramati Road" (small italic serif)
A small gold Ganesha emblem above the text.

Background: a softly blurred wedding aisle with marigold-wrapped white pillars, marigold torans with brass bells, banana leaves and brass samai lamps, a red carpet leading to a mandap, warm peach-gold sunset light, light drifting fog at the floor, a few falling rose petals.

Keep the scroll and text within the central 60% (safe area for cropping). Muted, warm, elegant palette; background low-contrast so the scroll stands out. No people, no watermark, no extra text.
```

## 14. Full Marathi invite card — 3:4 portrait (e.g. 1536×2048) — 4 events incl. Satyanarayan Mahapuja

Parents' names still missing: add under each name
`"श्री. ____ व सौ. ____ जोरी यांचे सुपुत्र"` / `"श्री. ____ व सौ. ____ कदम यांची सुकन्या"`.
If Devanagari comes out garbled, regenerate with the TEXT section replaced by
"Leave the parchment completely blank for text to be added later" and typeset on top.

```
A complete traditional Maharashtrian wedding invitation card, 3:4 portrait aspect ratio, premium printed-card quality, soft dreamy painterly illustration with fine gold detailing.

FRAME & ARTWORK:
An opened royal paper scroll (farman) filling the card, on carved teak wooden rollers at top and bottom with gold bands and gold finial end-caps; a red-and-yellow mauli thread with a small tassel hangs from the top roller. Cream handmade parchment with subtle paper texture. A Paithani border band (kumkum red with a gold lozenge chain motif) along the top and bottom of the parchment, and a thin double gold rule framing the text area. Around the scroll, softly blurred and low-contrast: marigold toran with small brass bells across the top, banana leaves and brass samai lamps at the lower corners, a few lotus flowers and drifting rose petals, warm peach-gold light, light fog at the bottom. A small gold Lord Ganesha emblem at the top centre of the parchment.

TEXT — Marathi Devanagari only, perfectly spelled, exactly as given, centred, generous line spacing, deep maroon (#8B1A1E) with headings in antique gold (#A8792C). Use an elegant traditional Devanagari serif (like Tiro Devanagari Marathi); names larger and more decorative. Top to bottom:

1. "॥ श्री गणेशाय नमः ॥" (small, maroon)
2. "शुभविवाह" (small heading, gold)
3. "आमचे येथे श्री गणेशाच्या कृपाशीर्वादाने" (small)
4. "चि. विशाल" (large, decorative)
   "जोरी परिवार" (small, below the name)
5. "&" (small gold ornamental divider)
6. "चि.सौ.कां. भक्ती" (large, decorative)
   "कदम परिवार" (small, below the name)
7. "यांचा शुभविवाह सोहळा योजिला आहे. या मंगल प्रसंगी आपण सहकुटुंब सहपरिवार उपस्थित राहावे, ही आग्रहाची विनंती." (small paragraph, 2–3 lines)
8. A thin gold ornamental rule, then the ceremony schedule as three neat lines, each with a tiny gold motif (rings, turmeric bowl, mandap):
   "साखरपुडा — शनिवार, २६ डिसेंबर २०२६ — सायं. ४:०० वा."
   "हळद — शनिवार, २६ डिसेंबर २०२६ — सायं. ६:०० वा."
   "शुभविवाह — रविवार, २७ डिसेंबर २०२६ — दु. १:२५ वा." (slightly bolder, highlighted as the main event)
9. "विवाहस्थळ" (small heading, gold)
   "ओम साई बँक्वेट हॉल" (medium)
   "माळेगाव बुद्रुक, पाहुणेवाडी, फलटण–बारामती रस्ता, महाराष्ट्र" (small)
10. A thin gold ornamental rule, then a separate small boxed panel (thin gold border, a tiny gold kalash motif at its top) for the fourth event, which is at a different place:
   "॥ सत्यनारायण महापूजा ॥" (small heading, gold)
   "बुधवार, दि. ३०/१२/२०२६" (small)
   "दुपारी ०२ वा. ४५ मि. (निवासस्थानी)" (small)
   "मु. पो. जांबुत (शरदवाडी), जोरीलवन, ता. शिरूर, जि. पुणे" (small)
11. A thin gold ornamental rule, then:
   "आपली उपस्थिती, हाच आमच्यासाठी सर्वात मोठा आशीर्वाद." (small italic)
   "स्नेहांकित — जोरी व कदम परिवार" (small, maroon)

SPELLING CHECK — render these words letter-for-letter, no added or dropped matras:
   जोरी = ज + ो + र + ी  ·  कदम = क + द + म  ·  परिवार = प + र + ि + व + ा + र  ·  स्नेहांकित
   सत्यनारायण  ·  महापूजा  ·  जांबुत  ·  शरदवाडी  ·  जोरीलवन  ·  शिरूर  ·  पुणे

COMPOSITION RULES:
All text inside the parchment, never touching the borders, with clear margins; nothing cropped. Balanced vertical rhythm, the names as the visual focus, the schedule clean and easy to read on a phone; text is dense, so use slightly smaller type rather than crowding the borders. Background muted so the scroll dominates. No English text, no Latin letters, no people, no photos, no watermark, no signature, no extra or invented words.
```
