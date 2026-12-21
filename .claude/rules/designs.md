---
paths:
  - "lib/demos.ts"
  - "public/site/demos/**"
  - "components/site/design-grid.tsx"
  - "app/(site)/demo/**"
---

# Designs: Claude Code notes

The rule is in `.ai/standards/designs.md`: read it before adding or changing a design. This file only adds what is specific to Claude Code.

- **Check the invite is live first:** `curl -s -o /dev/null -w "%{http_code}" https://aaiyeji.in/to-<slug>-wedding/` (or the preview/en URL, or local build if adding it in the same PR) must be 200 (or a 308 to the same path). If it 404s everywhere, say so and stop.
- **Take the screenshots yourself** with Playwright from the live invite (390 × 695 at 2× and 1440 × 900), wait for the opening animation, then convert with `cwebp` as the rule says. Save working files in the scratchpad, only the two final WebPs in the repo.
- **A real wedding needs the user to confirm the couple's OK** in the conversation. Without it, do not add it as `kind: "client"`.
- **Real weddings go at the end of the client group:** whenever a new real wedding (`kind: "client"`) is added, place it at the **end of the existing `kind: "client"` entries** in `demos` in `lib/demos.ts` (before the remaining `kind: "demo"` entries). Never place it ahead of **Jitesh & Khushbu (`khushbu-jitesh`)**, which must stay first on `/demo`, homepage `#designs` (`Find your perfect invite`), and the homepage hero (`heroDemos`).
- **Do not write marketing copy for `description`:** describe what the invite shows, in its order, and run it past the user.
- **URLs are fixed: the list is `/demo`, each design is `/demo/<slug>`, invites are `/to-<slug>-wedding/`.** They are already shared with clients and guests; never rename or move them.
