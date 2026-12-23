# Image prompts: Pruthviraj & Tejal (Rajasthani)

How to use: paste one prompt into Gemini (Nano Banana / Imagen), save the PNG in `art-src/`, then run the `cwebp` line under the title. Tell me the file is in place and I will wire it in and re-check the invite.

Order of impact: 1 doors, 2 garden, 3 curtains, 4 valance, 5 paper. After these five the whole look is Rajasthani; the event cards (Ganeshji Pujan, Mehndi, Haldi, Shaadi), the Our Moments photos and the share image (`og-en.jpg`, `og-hi.jpg`) still use the sample art and get prompts next.

Palette reminder (also inside each prompt): rani pink #C2185B, maroon #6B1F2A, saffron #F29F05, gold #C9A865, turquoise #1F8A9B, ivory #FBF1E3.

## 1. Doors: `doors.webp` (target 704 x 1520, ask 9:16 and I crop)
Save as `art-src/doors.png`, then `cwebp -q 82 -resize 704 1520 art-src/doors.png -o public/img/doors.webp` (crop to 704:1520 first). Replaces the lavender doors.

```text
TASK
Create one single image: a straight-on, perfectly flat front view of a pair of grand Rajasthani haveli main doors, the two door leaves filling the ENTIRE image edge to edge, top to bottom, no wall, no floor, no perspective.

COMPOSITION
- Flat front elevation, camera exactly centred, no tilt, no perspective distortion
- Two equal door leaves meeting on the exact vertical centre line, a thin brass seam between them
- The art fills the full canvas: no wall, no steps, no frame outside the doors
- Top 22% of the canvas: a carved cusped (multifoil) Rajasthani arch with a jaali (lattice) crown inside it
- Middle: large calm panels; the exact centre holds a medallion (see below)
- Bottom 25%: tall carved panels with a lotus-and-vine pattern
- Symmetric left to right, every carved detail mirrored

WOOD AND FINISH
- Dark polished sheesham wood in deep maroon-brown (#4A1520 to #6B1F2A)
- Raised hand-carved relief, you can feel the depth, soft highlights on the carved edges
- Panel borders inlaid with thin antique gold (#C9A865) lines
- A band of painted floral inlay (rani pink #C2185B, saffron #F29F05, turquoise #1F8A9B) running around each panel like pichwai flowers
- Slight natural wood grain, no scratches, no damage

CARVING DETAILS
- Top arch: scalloped cusps, each cusp ending in a tiny gold lotus bud
- Inside the arch: fine jaali lattice in gold, warm light seems to glow behind it
- Upper panels: a pair of mirrored peacocks (carved, not painted) facing the centre seam, tails fanned downward, small and elegant
- Mid panels: flowing floral creepers with marigold and lotus rosettes
- Lower panels: mirrored lotus vases with curling vines
- Between panels: a column of small gold beads

BRASS FITTINGS
- Rows of round domed brass studs (#C9A865, highlight #E6CF9A) along the vertical edges and panel borders
- Two large brass ring knockers, one on each leaf, at heart height, each on a carved lotus plate
- Two slim brass vertical hinges strips at the outer edges
- The seam in the centre is a slim brass strip with a small lotus finial at top and bottom

CENTRE MEDALLION (important)
- A large vertical oval medallion centred exactly on the seam, about 52% of the canvas width and 28% of the canvas height, centred at about 46% down from the top
- Ornate border: a scalloped gold frame with a row of tiny pearls, a ring of small carved petals outside it
- The inside of the oval is a plain, smooth, matte ivory-cream (#FBF1E3) surface with a very faint warm wash, completely EMPTY: no symbol, no pattern, no text
- Reason: a button label is placed on it later

MOOD
- Regal, warm, welcoming, the doors of a royal Rajasthani wedding
- Soft warm light, as if lit by late afternoon sun and a few oil lamps
- Rich colour but calm, the eye goes to the empty medallion

PALETTE (use only these, no neon, no purple, no lavender):
- Rani pink: #C2185B (accent), deep rani #8A1F45 (shadows)
- Maroon / wine: #6B1F2A (main ink colour), #4A1520 (deepest)
- Saffron / marigold: #F29F05 (bright), #D98200 (deep)
- Antique gold: #C9A865 (main gold), #E6CF9A (highlight), #8F6B2E (gold shadow)
- Turquoise (Jodhpur blue touch): #1F8A9B, soft #8FD0D6
- Ivory / cream: #FBF1E3, warm peach #F6DCD0
- Leaf green: #3F7D4E, soft #9CC5A1
- Sandstone: #D9A877, #B9825A

STYLE
- Hand-painted miniature / gouache illustration, Rajasthani Kishangarh-and-Mewar feel, soft and premium
- Fine gold-ink linework, gentle painterly shading, warm golden-hour light
- Rich but refined, like a luxury Indian wedding invitation, not a poster, not a cartoon
- Soft depth and subtle texture, no harsh outlines, no flat vector look
- Consistent light direction from the upper left, warm and soft
- Ornament is detailed but calm, nothing noisy or crowded

NEGATIVES (must NOT appear)
- No text, no letters, no numbers, no names, no monogram, no logo, no watermark, no signature
- No people, no faces, no hands, no animals unless the brief says so
- No Ganesha, no swastik, no om, no religious symbols unless the brief says so
- No purple, lavender, violet or cold blue-grey colour cast
- No Mughal-Gothic arches, no European columns, no Greek fountains, no cherubs
- No lens flare, no bokeh blobs, no vignette, no border, no frame around the image
- No photographic look, no 3D render plastic look, no neon glow
- No cropped half-objects at the edges unless the brief says it bleeds off the edge
- No extra doors, no extra windows, no clutter in the calm areas

COMMON MISTAKES TO AVOID
- Do not draw a single door instead of two leaves
- Do not draw blue or purple painted wood
- Do not draw perspective that makes the doors look like they recede
- Do not draw carved gods or religious figures on the doors
- Do not draw the arch cut off by the top edge
- Do not draw a visible wall around the doors

FINAL CHECKLIST (verify before answering)
- The medallion must stay empty
- All colours come from the palette above and the overall tone is warm, never cool
- Gold is antique and soft, not bright yellow, not metallic chrome
- Rani pink is rich and deep, not baby pink
- Ornament is detailed but calm, nothing is crowded
- Nothing that looks like text, a number or a logo
- The image is symmetric where the brief says so
- The edges of the canvas are clean, no stray marks, no frame
- It feels Rajasthani (jharokha, jaali, gota-patti, bandhani, haveli), not generic Indian and not Mughal-European
- It would still look good printed on a premium invitation card

OUTPUT
- One image only, PNG, highest resolution you can
- Perfectly symmetric left to right unless told otherwise
- Do not add anything that is not described above
```

## 2. Garden behind the doors: `garden.webp` (target 704 x 1520, ask 9:16 and I crop)
Save as `art-src/garden.png`, then `cwebp -q 82 -resize 704 1520 art-src/garden.png -o public/img/garden.webp`. Replaces the lavender garden.

```text
TASK
Create one single image: a tall portrait view of a royal Rajasthani haveli courtyard garden at golden hour, seen straight on, symmetric, with a large calm sky area at the top for the couple's names.

COMPOSITION
- Portrait 9:16, camera at eye level, centred, symmetric left to right
- Top 38% of the canvas: soft saffron-peach evening sky, a few thin warm clouds, very calm and EMPTY (names are written here later)
- Middle 30%: the far side of the courtyard, a low sandstone haveli wall with three arched jharokha windows, and one small domed chhatri on the left and one on the right on the roofline
- Centre of the middle area: a tall cusped arch gateway opening onto a distant pink-sandstone fort silhouette
- Lower 32%: the garden floor with a central marble fountain, symmetric flower beds and planters
- Leave the left and right edges mostly free: curtains are placed over them later

SKY
- Warm gradient from pale ivory-peach (#F6DCD0) at the horizon to soft saffron (#F29F05 at low opacity) and a hint of rose (#C2185B at low opacity) near the top
- A few thin cirrus clouds lit gold
- No sun disc, no birds, no stars

HAVELI AND CHHATRIS
- Sandstone (#D9A877 and #B9825A) with fine carved ornament, warm golden light on the faces, soft shadows
- Arched jharokhas with small carved brackets and tiny gold finials
- Two small chhatris with slim pillars and a gold-tipped dome, mirrored left and right
- Crenellated battlements along the top of the wall
- Painted floral band in rani pink and turquoise along the base of the wall

FOUNTAIN AND GARDEN
- A tiered marble lotus-shaped fountain in warm ivory marble, centred, with sparkling water in soft gold light, not too tall
- A chequered pattern of marble and sandstone tiles leading to it, in soft perspective
- Two symmetric rows of clipped cypress or ashoka trees in deep green (#3F7D4E)
- Symmetric beds of marigold (#F29F05), rose (#C2185B), and white jasmine around the fountain
- Two tall carved sandstone urns overflowing with bougainvillea in rani pink (#C2185B) on the left and right of the foreground
- A few fallen marigold petals on the tiles

TEXTURE AND DEPTH
- Soft atmospheric haze toward the fort, details fade in the distance
- Foreground slightly sharper, background slightly softer
- Warm light from the upper left, gentle long shadows
- The bottom 8% fades gently into soft cream so it blends into paper

MOOD
- Royal, serene, festive, an evening before a Rajasthani wedding
- No people, no animals, no peacocks (peacocks appear elsewhere)

PALETTE (use only these, no neon, no purple, no lavender):
- Rani pink: #C2185B (accent), deep rani #8A1F45 (shadows)
- Maroon / wine: #6B1F2A (main ink colour), #4A1520 (deepest)
- Saffron / marigold: #F29F05 (bright), #D98200 (deep)
- Antique gold: #C9A865 (main gold), #E6CF9A (highlight), #8F6B2E (gold shadow)
- Turquoise (Jodhpur blue touch): #1F8A9B, soft #8FD0D6
- Ivory / cream: #FBF1E3, warm peach #F6DCD0
- Leaf green: #3F7D4E, soft #9CC5A1
- Sandstone: #D9A877, #B9825A

STYLE
- Hand-painted miniature / gouache illustration, Rajasthani Kishangarh-and-Mewar feel, soft and premium
- Fine gold-ink linework, gentle painterly shading, warm golden-hour light
- Rich but refined, like a luxury Indian wedding invitation, not a poster, not a cartoon
- Soft depth and subtle texture, no harsh outlines, no flat vector look
- Consistent light direction from the upper left, warm and soft
- Ornament is detailed but calm, nothing noisy or crowded

NEGATIVES (must NOT appear)
- No text, no letters, no numbers, no names, no monogram, no logo, no watermark, no signature
- No people, no faces, no hands, no animals unless the brief says so
- No Ganesha, no swastik, no om, no religious symbols unless the brief says so
- No purple, lavender, violet or cold blue-grey colour cast
- No Mughal-Gothic arches, no European columns, no Greek fountains, no cherubs
- No lens flare, no bokeh blobs, no vignette, no border, no frame around the image
- No photographic look, no 3D render plastic look, no neon glow
- No cropped half-objects at the edges unless the brief says it bleeds off the edge
- No extra doors, no extra windows, no clutter in the calm areas

COMMON MISTAKES TO AVOID
- Do not draw a European or Greek garden statue
- Do not draw people walking in the courtyard
- Do not draw a sun disc or birds in the sky
- Do not draw tall cypress trees blocking the sky area
- Do not draw cold blue shadows
- Do not draw a busy, crowded foreground

FINAL CHECKLIST (verify before answering)
- The top sky must stay empty
- All colours come from the palette above and the overall tone is warm, never cool
- Gold is antique and soft, not bright yellow, not metallic chrome
- Rani pink is rich and deep, not baby pink
- Ornament is detailed but calm, nothing is crowded
- Nothing that looks like text, a number or a logo
- The image is symmetric where the brief says so
- The edges of the canvas are clean, no stray marks, no frame
- It feels Rajasthani (jharokha, jaali, gota-patti, bandhani, haveli), not generic Indian and not Mughal-European
- It would still look good printed on a premium invitation card

HOW THE IMAGE IS USED (so you can make good choices)
- It is shown on a phone, about 390 px wide, so large shapes read better than tiny detail
- Fine detail is welcome, but the main shapes must be clear at thumbnail size
- Text from the website sits on or near this image, so keep calm areas calm
- The image is later compressed to webp, so avoid very noisy textures that compress badly
- Colours are checked against the palette, so stay inside it
- If a detail is unclear, choose the simpler, more elegant option
- Keep proportions exactly as described, the layout depends on them
- Do not add a caption, a title or an explanation inside the image

OUTPUT
- One image only, PNG, highest resolution you can
- Perfectly symmetric left to right unless told otherwise
- Do not add anything that is not described above
```

## 3. Tied-back curtains: `curtain-tied.webp` (target 704 x 1520, transparent centre)
Save as `art-src/curtain-tied.png`, remove the magenta to transparent (same as the other keyed art), then `cwebp -q 82 -alpha_q 90 -resize 704 1520 ... -o public/img/curtain-tied.webp`. Replaces the lavender curtains.

```text
TASK
Create one single image: two rich silk drapes tied back, one hanging down the left edge and one down the right edge of a tall portrait canvas, with the whole centre empty.

COMPOSITION
- Portrait 9:16, straight front view, mirrored left and right
- Left drape occupies the left 24% of the canvas width, right drape the right 24%
- The middle 52% is completely empty flat magenta (#FF00FF)
- Each drape falls from the very top edge to the very bottom edge, bunched and tied back at about 60% down
- Each tie-back is a thick gold tassel rope with a large gold tassel, and a small flower

FABRIC
- Heavy raw silk in deep rani pink (#8A1F45 in shadow, #C2185B in light)
- Soft rounded vertical folds, a gentle sheen, believable weight
- Inner lining shows slightly in saffron (#F29F05) where the fabric folds back
- A wide gota-patti gold ribbon border (#C9A865) running down the inner edge of each drape, with a zigzag pattern
- Narrow bands of leheriya (diagonal wave stripes) in rani, saffron and ivory near the bottom third
- Tiny gold mirror-work (shisha) circles scattered sparsely along the border

TOP AND BOTTOM
- Drapes begin under the top edge: the top 12% is gathered pleats that a separate valance covers later, so keep it plain gathered silk
- Bottom: the fabric pools slightly on the floor and the bottom edge stays inside the canvas, with a short gold fringe
- Gold tassels hang from the tie-backs and sway slightly

LIGHT
- Warm light from the upper left, highlights on the fold crests, rich shadows in the valleys
- The inner edges are softly lit, the outer edges darker

PALETTE (use only these, no neon, no purple, no lavender):
- Rani pink: #C2185B (accent), deep rani #8A1F45 (shadows)
- Maroon / wine: #6B1F2A (main ink colour), #4A1520 (deepest)
- Saffron / marigold: #F29F05 (bright), #D98200 (deep)
- Antique gold: #C9A865 (main gold), #E6CF9A (highlight), #8F6B2E (gold shadow)
- Turquoise (Jodhpur blue touch): #1F8A9B, soft #8FD0D6
- Ivory / cream: #FBF1E3, warm peach #F6DCD0
- Leaf green: #3F7D4E, soft #9CC5A1
- Sandstone: #D9A877, #B9825A

STYLE
- Hand-painted miniature / gouache illustration, Rajasthani Kishangarh-and-Mewar feel, soft and premium
- Fine gold-ink linework, gentle painterly shading, warm golden-hour light
- Rich but refined, like a luxury Indian wedding invitation, not a poster, not a cartoon
- Soft depth and subtle texture, no harsh outlines, no flat vector look
- Consistent light direction from the upper left, warm and soft
- Ornament is detailed but calm, nothing noisy or crowded

BACKGROUND KEY
- Everything that must be transparent is flat solid pure magenta #FF00FF
- No shadow, gradient, glow or texture on the magenta, hard clean edges between art and magenta
- Do not use magenta (#FF00FF) or any pink close to it inside the artwork itself (use rani #C2185B instead)

NEGATIVES (must NOT appear)
- No text, no letters, no numbers, no names, no monogram, no logo, no watermark, no signature
- No people, no faces, no hands, no animals unless the brief says so
- No Ganesha, no swastik, no om, no religious symbols unless the brief says so
- No purple, lavender, violet or cold blue-grey colour cast
- No Mughal-Gothic arches, no European columns, no Greek fountains, no cherubs
- No lens flare, no bokeh blobs, no vignette, no border, no frame around the image
- No photographic look, no 3D render plastic look, no neon glow
- No cropped half-objects at the edges unless the brief says it bleeds off the edge
- No extra doors, no extra windows, no clutter in the calm areas

COMMON MISTAKES TO AVOID
- Do not draw a full curtain covering the whole width
- Do not draw curtains that are not mirrored
- Do not draw purple, mauve or lavender fabric
- Do not draw text or monograms woven into the fabric
- Do not draw magenta used inside the fabric
- Do not draw a hard black outline around the drapes

FINAL CHECKLIST (verify before answering)
- The centre must stay pure magenta
- All colours come from the palette above and the overall tone is warm, never cool
- Gold is antique and soft, not bright yellow, not metallic chrome
- Rani pink is rich and deep, not baby pink
- Ornament is detailed but calm, nothing is crowded
- Nothing that looks like text, a number or a logo
- The image is symmetric where the brief says so
- The edges of the canvas are clean, no stray marks, no frame
- It feels Rajasthani (jharokha, jaali, gota-patti, bandhani, haveli), not generic Indian and not Mughal-European
- It would still look good printed on a premium invitation card

HOW THE IMAGE IS USED (so you can make good choices)
- It is shown on a phone, about 390 px wide, so large shapes read better than tiny detail
- Fine detail is welcome, but the main shapes must be clear at thumbnail size
- Text from the website sits on or near this image, so keep calm areas calm
- The image is later compressed to webp, so avoid very noisy textures that compress badly
- Colours are checked against the palette, so stay inside it
- If a detail is unclear, choose the simpler, more elegant option
- Keep proportions exactly as described, the layout depends on them
- Do not add a caption, a title or an explanation inside the image

OUTPUT
- One image only, PNG, highest resolution you can
- Perfectly symmetric left to right unless told otherwise
- Do not add anything that is not described above
```

## 4. Valance (top pelmet): `valance.webp` (target 1792 x 592, transparent below)
Save as `art-src/valance.png`, remove magenta to transparent, then `cwebp -q 82 -alpha_q 90 -resize 1792 592 ... -o public/img/valance.webp`. Replaces the lavender valance.

```text
TASK
Create one single image: a wide ornamental pelmet (valance) hanging along the top edge, seen straight on, with everything below its scalloped lower edge empty.

COMPOSITION
- Wide landscape, about 3:1 (1792 x 592), straight front view, perfectly symmetric
- The pelmet fills the full width edge to edge and the top 55% of the height, flush to the top edge
- Its lower edge is a row of seven large scallops (cusped Rajasthani arches), the middle one the largest
- Below the scallops: flat magenta (#FF00FF)

FABRIC AND TRIM
- Rani pink raw silk (#C2185B) with gathered pleats along the upper band
- A wide gota-patti gold border (#C9A865) along every scallop edge, with a fine zigzag
- Between scallops, a gold tassel (about 6% of the height) with a small saffron bead
- Centre scallop: a small gold lotus crest, no symbol or text
- A thin row of tiny gold bells along the lower edge, each bell very small

DECOR
- Above the pleats: a slim carved wooden cornice in dark maroon (#4A1520) with gold beading
- A short marigold toran (garland) draped in two shallow swags across the pelmet, orange (#F29F05) and deep orange (#D98200) flowers with green mango leaves
- Keep the marigolds small and neat, not heavy

LIGHT
- Warm soft light from the upper left, gentle highlights on the pleats and gold
- Soft shadow under the scallops stays inside the artwork, none on the magenta

PALETTE (use only these, no neon, no purple, no lavender):
- Rani pink: #C2185B (accent), deep rani #8A1F45 (shadows)
- Maroon / wine: #6B1F2A (main ink colour), #4A1520 (deepest)
- Saffron / marigold: #F29F05 (bright), #D98200 (deep)
- Antique gold: #C9A865 (main gold), #E6CF9A (highlight), #8F6B2E (gold shadow)
- Turquoise (Jodhpur blue touch): #1F8A9B, soft #8FD0D6
- Ivory / cream: #FBF1E3, warm peach #F6DCD0
- Leaf green: #3F7D4E, soft #9CC5A1
- Sandstone: #D9A877, #B9825A

STYLE
- Hand-painted miniature / gouache illustration, Rajasthani Kishangarh-and-Mewar feel, soft and premium
- Fine gold-ink linework, gentle painterly shading, warm golden-hour light
- Rich but refined, like a luxury Indian wedding invitation, not a poster, not a cartoon
- Soft depth and subtle texture, no harsh outlines, no flat vector look
- Consistent light direction from the upper left, warm and soft
- Ornament is detailed but calm, nothing noisy or crowded

BACKGROUND KEY
- Everything that must be transparent is flat solid pure magenta #FF00FF
- No shadow, gradient, glow or texture on the magenta, hard clean edges between art and magenta
- Do not use magenta (#FF00FF) or any pink close to it inside the artwork itself (use rani #C2185B instead)

NEGATIVES (must NOT appear)
- No text, no letters, no numbers, no names, no monogram, no logo, no watermark, no signature
- No people, no faces, no hands, no animals unless the brief says so
- No Ganesha, no swastik, no om, no religious symbols unless the brief says so
- No purple, lavender, violet or cold blue-grey colour cast
- No Mughal-Gothic arches, no European columns, no Greek fountains, no cherubs
- No lens flare, no bokeh blobs, no vignette, no border, no frame around the image
- No photographic look, no 3D render plastic look, no neon glow
- No cropped half-objects at the edges unless the brief says it bleeds off the edge
- No extra doors, no extra windows, no clutter in the calm areas

COMMON MISTAKES TO AVOID
- Do not draw an uneven number of scallops that is not symmetric
- Do not draw heavy hanging garlands that cover the scallops
- Do not draw Ganesha or any symbol on the crest
- Do not draw purple or lavender fabric
- Do not draw magenta used inside the fabric
- Do not draw a drop shadow on the magenta

FINAL CHECKLIST (verify before answering)
- Below the scallops must stay pure magenta
- All colours come from the palette above and the overall tone is warm, never cool
- Gold is antique and soft, not bright yellow, not metallic chrome
- Rani pink is rich and deep, not baby pink
- Ornament is detailed but calm, nothing is crowded
- Nothing that looks like text, a number or a logo
- The image is symmetric where the brief says so
- The edges of the canvas are clean, no stray marks, no frame
- It feels Rajasthani (jharokha, jaali, gota-patti, bandhani, haveli), not generic Indian and not Mughal-European
- It would still look good printed on a premium invitation card

HOW THE IMAGE IS USED (so you can make good choices)
- It is shown on a phone, about 390 px wide, so large shapes read better than tiny detail
- Fine detail is welcome, but the main shapes must be clear at thumbnail size
- Text from the website sits on or near this image, so keep calm areas calm
- The image is later compressed to webp, so avoid very noisy textures that compress badly
- Colours are checked against the palette, so stay inside it
- If a detail is unclear, choose the simpler, more elegant option
- Keep proportions exactly as described, the layout depends on them
- Do not add a caption, a title or an explanation inside the image

QUALITY BAR
- Premium, hand-finished, the kind of art a royal wedding stationer would commission
- Edges are crisp and clean, interiors are softly shaded
- Gold has gentle highlights and warm shadows, it is never flat yellow
- Silk and paper look like silk and paper, not plastic
- Every repeated element is truly identical on both sides
- Nothing floats, everything hangs or rests naturally
- The overall impression is warm, festive and calm
- Nothing in the image can be read as a word

OUTPUT
- One image only, PNG, highest resolution you can
- Perfectly symmetric left to right unless told otherwise
- Do not add anything that is not described above
```

## 5. Paper tile behind the cards: `paper.webp` (target 1024 x 257, seamless tile)
Save as `art-src/paper.png`, then `cwebp -q 80 -resize 1024 257 art-src/paper.png -o public/img/paper.webp`. It tiles horizontally and vertically, so the edges must match.

```text
TASK
Create one single image: a seamless repeating handmade-paper background tile with a very faint Rajasthani tone-on-tone pattern.

COMPOSITION
- Wide strip, 4:1 (1024 x 257), flat top-down, no perspective, no lighting gradient
- Must tile perfectly: left edge matches right edge, top edge matches bottom edge
- No border, no vignette, no corner marks

BASE
- Warm ivory-cream handmade paper (#FBF1E3 blending to #F6E4D2)
- Very fine fibre texture, barely visible
- Evenly lit, no dark areas

PATTERN
- A loose diagonal grid of tiny motifs, tone-on-tone in slightly darker peach (#EDD2BC)
- Motif A: a small bandhani dot cluster (five dots in a flower shape)
- Motif B: a small paisley (keri) about 14 px tall
- Motif C: a tiny four-petal jaali flower
- Alternate A, B, C in the grid, with generous empty space between
- A few extremely faint gold (#C9A865 at 25% opacity) dots between motifs
- Contrast is very low, text over it must stay readable

MOOD
- Quiet, premium, calm, like the inner page of a royal invitation

PALETTE (use only these, no neon, no purple, no lavender):
- Rani pink: #C2185B (accent), deep rani #8A1F45 (shadows)
- Maroon / wine: #6B1F2A (main ink colour), #4A1520 (deepest)
- Saffron / marigold: #F29F05 (bright), #D98200 (deep)
- Antique gold: #C9A865 (main gold), #E6CF9A (highlight), #8F6B2E (gold shadow)
- Turquoise (Jodhpur blue touch): #1F8A9B, soft #8FD0D6
- Ivory / cream: #FBF1E3, warm peach #F6DCD0
- Leaf green: #3F7D4E, soft #9CC5A1
- Sandstone: #D9A877, #B9825A

STYLE
- Hand-painted miniature / gouache illustration, Rajasthani Kishangarh-and-Mewar feel, soft and premium
- Fine gold-ink linework, gentle painterly shading, warm golden-hour light
- Rich but refined, like a luxury Indian wedding invitation, not a poster, not a cartoon
- Soft depth and subtle texture, no harsh outlines, no flat vector look
- Consistent light direction from the upper left, warm and soft
- Ornament is detailed but calm, nothing noisy or crowded

NEGATIVES (must NOT appear)
- No text, no letters, no numbers, no names, no monogram, no logo, no watermark, no signature
- No people, no faces, no hands, no animals unless the brief says so
- No Ganesha, no swastik, no om, no religious symbols unless the brief says so
- No purple, lavender, violet or cold blue-grey colour cast
- No Mughal-Gothic arches, no European columns, no Greek fountains, no cherubs
- No lens flare, no bokeh blobs, no vignette, no border, no frame around the image
- No photographic look, no 3D render plastic look, no neon glow
- No cropped half-objects at the edges unless the brief says it bleeds off the edge
- No extra doors, no extra windows, no clutter in the calm areas

COMMON MISTAKES TO AVOID
- Do not draw a visible border or vignette
- Do not draw strong contrast that hurts text readability
- Do not draw large motifs that dominate the tile
- Do not draw any lavender or grey tint
- Do not draw a lighting gradient across the strip
- Do not draw text, numbers or symbols

FINAL CHECKLIST (verify before answering)
- The edges must tile seamlessly
- All colours come from the palette above and the overall tone is warm, never cool
- Gold is antique and soft, not bright yellow, not metallic chrome
- Rani pink is rich and deep, not baby pink
- Ornament is detailed but calm, nothing is crowded
- Nothing that looks like text, a number or a logo
- The image is symmetric where the brief says so
- The edges of the canvas are clean, no stray marks, no frame
- It feels Rajasthani (jharokha, jaali, gota-patti, bandhani, haveli), not generic Indian and not Mughal-European
- It would still look good printed on a premium invitation card

HOW THE IMAGE IS USED (so you can make good choices)
- It is shown on a phone, about 390 px wide, so large shapes read better than tiny detail
- Fine detail is welcome, but the main shapes must be clear at thumbnail size
- Text from the website sits on or near this image, so keep calm areas calm
- The image is later compressed to webp, so avoid very noisy textures that compress badly
- Colours are checked against the palette, so stay inside it
- If a detail is unclear, choose the simpler, more elegant option
- Keep proportions exactly as described, the layout depends on them
- Do not add a caption, a title or an explanation inside the image

QUALITY BAR
- Premium, hand-finished, the kind of art a royal wedding stationer would commission
- Edges are crisp and clean, interiors are softly shaded
- Gold has gentle highlights and warm shadows, it is never flat yellow
- Silk and paper look like silk and paper, not plastic
- Every repeated element is truly identical on both sides
- Nothing floats, everything hangs or rests naturally
- The overall impression is warm, festive and calm
- Nothing in the image can be read as a word

OUTPUT
- One image only, PNG, highest resolution you can
- Perfectly symmetric left to right unless told otherwise
- Do not add anything that is not described above
```
