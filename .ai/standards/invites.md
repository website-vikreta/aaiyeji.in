# Invites (/to-<slug>-wedding)

Rules for every invitation site in `standalone/` and its built copy in `public/`. Applies to every person and every AI tool.

## URLs never change

- A client invite lives at `https://aaiyeji.in/to-<slug>-wedding/` (and `/en` for the English page). Once it is sent to guests it is fixed for good: never rename, move or delete it, and never let a merge drop its files.
- The same goes for `/demo` (design list), `/demo/<slug>` (design pages) and every page in the live sitemap.
- If a slug must change, keep the old URL working with a redirect in `next.config.ts` (see `/to-vijay-leena-wedding`).
- `.gitignore` ignores `public/to-*/en/index.html` (generated aliases), but two-language invites commit theirs with `git add -f`. Never let them drop out.

## Favicon: always Aaiyeji

Every invite shows the Aaiyeji icon in the browser tab, never the couple's own emblem or a framework default.

- Best: `<link rel="icon" href="/brand-assets/aaiyeji-favicon.svg" />` in the invite's `index.html` (and `en/index.html`), as Leena & Vijay does.
- An invite that ships its own `favicon.svg` / `favicon.ico` must ship a copy of `public/brand-assets/aaiyeji-favicon.svg` / `public/favicon.ico`.
- An invite with no icon link falls back to `public/favicon.ico` (the Aaiyeji icon). Never delete it.

## Before you push or merge

1. Every live URL still answers the same: compare the live sitemap plus every `public/to-*` (with `/en`) against your local build, status and title.
2. `git ls-tree -r --name-only origin/releases/<current> public standalone` has nothing missing from `git ls-files public standalone`.
3. Open the invite: the tab shows the Aaiyeji icon.

## Before you raise a PR

Run the `invite-standards` skill (`.claude/skills/invite-standards/SKILL.md`) and `scripts/check-invite.sh <slug>`. No PR until it passes.

## RSVP
An invite with an RSVP form saves to its own Google Sheet. Follow `.ai/standards/rsvp.md` (skill `rsvp-invite`) and hand the sheet link to the user.
