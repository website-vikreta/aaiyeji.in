---
paths:
  - "standalone/**"
  - "public/to-*/**"
  - "public/preview/**"
  - "next.config.ts"
---

# Invites: Claude Code notes

The rule is in `.ai/standards/invites.md`: read it before touching an invite, its route or its favicon.

- Client links are already with guests. A change that could 404 any `/to-<slug>-wedding` URL (or `/en`) is never acceptable, even by accident: compare every live URL before saying a merge is safe.
- After `git add -A`, re-check that the force-tracked `public/to-*/en/index.html` files are still in the index.
- New invite: link `/brand-assets/aaiyeji-favicon.svg` as its icon. Never use the couple's emblem as the favicon.
