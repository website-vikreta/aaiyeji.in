---
name: invite-standards
description: Checklist every developer and AI agent must pass before raising a PR for a new or changed wedding invite (/to-<slug>-wedding). Covers URL, Hindi/English pages, footer, what must not be there, and image/SEO gates.
---

# Invite standards

Starting a new invite? Use the `new-invite` skill (`.ai/commands/new-invite.md`); this is the check at the end.

Read `.ai/standards/invites.md` and `.ai/standards/designs.md` too. No PR until `scripts/check-invite.sh <slug>` prints `OK`.

## 1. URL
- `https://aaiyeji.in/to-<slug>-wedding/`, lowercase, hyphens. Source in `standalone/<slug>-wedding`, build in `public/to-<slug>-wedding`.
- Once sent to guests the URL is fixed forever. Never rename, move or delete; use a redirect in `next.config.ts` if a slug must change.

## 2. Language (Hindi / English)
- Default page in the couple's language, plus `/en/` English page. Two-language invites commit `en/index.html` with `git add -f`.
- Set `<html lang>` correctly on each page (`hi`, `mr`, `en`...). Same content, dates and names on both.
- New invites need both. An English-only invite serves the same page at `/en/`.

## 3. Footer
- Footer credit: **Made with love by [Aaiyeji.in](https://aaiyeji.in)** (as in Sakshi & Nikhil), on every page, plus separate language links (`English` and `हिन्दी` / the couple's language) to the other page. Never the couple's emblem as branding.

## 4. Must not be there
- Prices or package names, placeholder or lorem text, em dashes in copy, the couple's emblem as favicon, debug logs, unused assets (`assets/original`, source PNGs), phone numbers the couple did not approve, autoplay audio with sound before a tap.

## 5. Images, performance, SEO (hard gate)
- All images `.webp` (no png/jpg/gif), each under ~300 KB, hero under ~150 KB; below-fold images `loading="lazy"` with width/height.
- `<title>`, meta description, `og:image` (webp or jpg 1200x630 under 300 KB), canonical, Aaiyeji favicon `/brand-assets/aaiyeji-favicon.svg`.
- Run Lighthouse on mobile: Performance 85+, SEO 95+.
- Add the demo card per `.ai/standards/designs.md`: screenshots must show the opened invite, never the loading or tap-to-open screen.
