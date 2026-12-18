# Gemini prompts: layered 3D scenes

For the South Indian temple wedding invite. Companion to `PLAN.md` (which holds the single-image prompts 02–07, 09, 13–24, 26–28).
Real 3D depth comes from **separate layers that line up pixel for pixel**. Generate one master per scene, then extract layers by *editing* the master.

## The 3 rules

1. **Master first, then extract.** For each scene, generate the full master image. Then, in the same chat, attach it and run the "extract" prompts. Never generate layers from scratch (each run drifts and the layers won't line up).
2. **Magenta means cut-out.** Wherever a prompt says `#FF00FF`, I remove that colour later to get transparency. Never ask Gemini for "transparent".
3. **Start every extract prompt with this lock line:**

> **[lock line]** Keep the canvas size, framing and the position, size and shape of everything you keep pixel-identical to the attached image. Change nothing else.

If layers drift out of line, tell me. I can nudge by a few pixels, not fix large drift.

## Style anchor (paste at the start of every MASTER prompt)

> **[anchor]** Premium hand-painted gouache illustration for a South Indian temple wedding invitation, warm blush-peach, terracotta, deep kumkum maroon and antique gold palette, soft painterly texture, fine gold detailing, rich but uncluttered, no text, no letters, no watermark.

Export layers as **PNG at original size**. Use the highest resolution Gemini gives.

---

## SCENE A: Hero (4 layers, parallax). Aspect 9:16 (1080×1920 or larger)

**A0 `hero-master`** (master, you don't need to send this)
> [anchor] Tall vertical scene. A grand Dravidian temple with a tall gopuram and golden vimana in the upper middle, soft green hills and palms behind, very pale sky with the top 25% airy. A stone path runs from the temple gate straight toward the viewer, flanked on both sides by two ornate carved-gold gates, brass pots overflowing with orange marigolds and white jasmine, banana plants and brass kuthuvilakku lamps. On the path, seen from behind and small, a couple walks hand in hand: groom in white veshti with gold border and angavastram, bride in deep red Kanjeevaram silk with a jasmine gajra. The bottom 30% fades softly into plain blush-peach #F8E4D6.

**A1 `hero-bg.png`**: sky, hills, temple, palms, far path only
> [lock line] Remove the couple, the two gold gates, all brass pots, flowers, lamps and foreground banana plants. Fill the removed areas by continuing the stone path and landscape naturally so the picture looks complete and empty. Keep the temple, hills, sky, palms and the fade to blush at the bottom.

**A2 `hero-mid.png`**: gates and side pots
> [lock line] Keep ONLY the two ornate gold gates and the brass pots with marigolds and jasmine closest to them. Replace everything else (sky, temple, hills, path, couple, foreground) with flat #FF00FF.

**A3 `hero-couple.png`**: the couple
> [lock line] Keep ONLY the walking couple, complete head to toe, with a soft clean edge. Replace everything else with flat #FF00FF.

**A4 `hero-fg.png`**: front foreground
> [lock line] Keep ONLY the large foreground marigold-and-jasmine pots, banana leaves and lamps at the bottom corners and lower edges, closest to the viewer. Replace everything else with flat #FF00FF.

*Used for:* layers drift at different speeds (sky slowest, flowers fastest) and sway slightly with scroll.

---

## SCENE B: The doors (5 layers, the big 3D moment). Aspect 3:4 (1536×2048 or larger)

All layers must share one canvas, so do them as one chain in a single chat. **B0 is the master and also a deliverable.**

**B0 `door-frame.png`**
> [anchor] Front view of a grand carved temple portal in antique gold stone, perfectly symmetrical and straight-on: carved yali pillars, a stepped lintel with a lotus kirtimukha crest, a thick marigold and mango-leaf garland with small brass bells across the lintel, a 3-step stone threshold at the bottom. The doorway opening is a clean upright rectangle spanning exactly from 21% to 79% of the width and 19% to 86% of the height. Fill the opening with flat #FF00FF, and fill everything outside the portal with flat #FF00FF too.

**B1 `door-leaves.png`**: attach B0
> [lock line] Replace the #FF00FF opening only with a pair of closed double doors that fill it edge to edge: dark kumkum-maroon teak, carved gold lotus panels, peacocks, vines and brass studs; a vertical seam exactly in the centre; a brass ring on each leaf; and an empty rectangular panel on each leaf at eye level. Leave the portal and the outside as they are.

**B2 `door-hall-back.png`**: attach B0
> [lock line] Replace the #FF00FF opening only with a view into a deep sacred hall: warm golden glowing back wall with a faint carved shrine arch in the centre, rows of tall carved pillars receding into the distance, soft golden light haze, deep maroon at the sides. No people, no steps, no foreground objects.

**B3 `door-hall-steps.png`**: attach B0
> [lock line] Replace the #FF00FF opening with a flight of 4 warm stone steps across the bottom 30% of the opening, with rows of lit brass diyas on both sides of each step, and flat #FF00FF everywhere above the steps. Keep the portal and the outside magenta as they are.

**B4 `door-glow-dust.png`** (optional, adds depth)
> Soft floating golden dust motes and tiny marigold petals scattered across a 3:4 canvas, varied sizes, gentle glow, on flat #FF00FF.

*Used for:* doors swing in real 3D on their hinges, the hall slides back in depth, steps rise toward you, dust floats, and the story card scales out of the glow.

---

## SCENE C: Peacock garden (3 layers). Aspect 9:16

**C0 `garden-master`** (master)
> [anchor] Tall vertical garden: two carved gold pavilions (Kerala/Chettinad mandapam style) at the left and right edges, a gentle stone bridge with brass railings in the middle, a male peacock standing on each side facing each other, lush banana leaves, red hibiscus, white jasmine and lotus pods around, a small flight of stone steps at the bottom. The top 15% and bottom 15% fade to calm blush #F8E4D6.

**C1 `garden-bg.png`**
> [lock line] Remove the peacocks, foreground foliage and flowers. Keep the pavilions, bridge, far trees and sky; complete the area behind what you removed.

**C2 `garden-peacocks.png`**
> [lock line] Keep ONLY the two peacocks and the bridge railings they stand on; everything else flat #FF00FF.

**C3 `garden-fg.png`**
> [lock line] Keep ONLY the large foreground leaves, hibiscus, jasmine and lotus pods at the lower and side edges; everything else flat #FF00FF.

---

## SCENE D: Elephants finale (3 layers). Aspect 9:16

**D0 `finale-master`** (master)
> [anchor] Two decorated temple elephants facing each other, trunks raised to form an arch with a pink lotus held between them, gold-embroidered maroon caparisons and gold nettipattam headdresses, standing in a calm lotus pond at golden hour, a gopuram faint in the distance, flowering plumeria and hibiscus branches in the top corners. The top 25% is calm pale blush.

**D1 `finale-bg.png`**
> [lock line] Remove the elephants and the flowering branches. Keep the pond, lotuses, distant gopuram and sky; complete the area behind the elephants.

**D2 `finale-elephants.png`**
> [lock line] Keep ONLY the two elephants and the lotus between their trunks; everything else flat #FF00FF.

**D3 `finale-fg.png`**
> [lock line] Keep ONLY the flowering branches in the corners and the lotus leaves and flowers in the lower foreground; everything else flat #FF00FF.

---

## SCENE E: Event cards (optional upgrade, 2 layers × 4 events). Aspect 4:5

Use scene prompts 13–16 from `PLAN.md` as the master for each (Nalangu, Sangeet, Muhurtham, Reception), then:

**`fn-<name>-bg.png`**
> [lock line] Remove the couple and any people; complete the scene behind them.

**`fn-<name>-couple.png`**
> [lock line] Keep ONLY the couple and any props they touch; everything else flat #FF00FF.

*Used for:* the couple lifts off the arch as you scroll. Skip if short on time.

---

## Single images (no layers). Prompts are in `PLAN.md`

02 `scroll-rod` · 03 `gold-coin-ganesha` · 04 `toran-corners` · 05 `toran-top` · 06 `arch-frame` · 07 `ganesh-line` · 09 `skyline-strip` · 13–16 event scenes · 17 `event-frame` · 18 `event-crown` · 19–24 gallery photos · 26 `petals` · 27 `paper` · 28 `icon`.

**Skip these from `PLAN.md`** (replaced by the layered scenes above): 01, 08, 10, 11, 12, 25.

## Checklist to send

| Group | Files | Count |
|---|---|---|
| Layered, required | A1–A4, B0–B3, C1–C3, D1–D3 | 14 |
| Layered, optional | B4, scene E (8) | 9 |
| Single | 02, 03, 04, 05, 06, 07, 09, 13–16, 17, 18, 19–24, 26, 27, 28 | 23 |

**Do first:** Scene B (doors) and Scene A (hero). They carry most of the video's feel. Send them as soon as they're ready and I'll wire them up and test before you do the rest.
