# Adding a wedding invitation (instructions for Claude / any LLM)

Each invite is **data only**. Never copy or edit a design to make one invite. Never add routes, rewrites or CSS for one invite.

## How it works

| What | Where |
|---|---|
| Couple's text, events, map link | `invites/{slug}.ts` |
| List of all invites | `invites/index.ts` |
| Images + music | `public/invite/{slug}/` |
| Designs (page + script + types) | `templates/{design}/` |
| Design stylesheet | `public/templates/{design}.css` |
| URL logic + page metadata | `lib/invites.ts` |
| The one page + layout serving every invite | `app/invite/[slug]/` (public URL `/to-{slug}` via `next.config.ts`) |

- URL: `aaiyeji.in/to-{slug}` = first language in `langs`; `/to-{slug}/{lang}` = every other language.
- Pages are static HTML built on deploy, `noindex`, with their own root layout (no aaiyeji.in site styles or scripts).

## Add a new invite: steps

1. **Slug:** `{first-name}-{second-name}-wedding`, lowercase, in the order the family wants names shown (e.g. `dhaval-vaishali-wedding` = groom first).
2. **Pick a design:** `pichwai` (Hindi/Gujarati look, Radha-Krishna, events grouped by day) or `envelope` (Marathi look, wax-seal envelope, 3 events with add-to-calendar). Ask if unclear.
3. **Data file:** copy an invite that uses the same design to `invites/{slug}.ts`:
   - pichwai → copy `dhaval-vaishali-wedding.ts`
   - envelope → copy `rutika-abhishek-wedding.ts`
   Replace every value. Fields are documented in `templates/{design}/types.ts`; TypeScript fails the build if one is missing.
   - First key in `langs` is the default language (e.g. `hi`, `mr`, `gu`), the second is usually `en`.
   - Use only facts the family gave (their details form). Never invent names, times, parents or venues. Unknown → ask.
   - Envelope `events[].start/end` are **UTC** (`YYYYMMDDTHHMMSSZ`; IST minus 5:30).
4. **Register it:** add an import and one line in `invites/index.ts` (keep alphabetical).
5. **Assets:** create `public/invite/{slug}/` with the files below (exact names; the design loads them by name).
6. **Check:** `npm run build`, then open `/to-{slug}` and `/to-{slug}/en` (`npm run dev`).

## Assets per design

**pichwai** → `public/invite/{slug}/`
- `img/`: `arch` `bells` `bells-gold` `couple` `cows-a` `cows-b` `dome` `elephant` `emblem` `foliage` `lotus-buds` `lotus-pond` `raas-arc` `radha-krishna` (all `.webp`, transparent PNG art converted)
- `img/og-hi.jpg`, `img/og.jpg`: share cards, 1200×630 (names match each language's `ogImage`)
- `audio/music.m4a` + `audio/music.mp3`
- Reusing the same art as another pichwai invite: copy that invite's `img/` and only redo the share cards.

**envelope** → `public/invite/{slug}/`
- `images/`: `01-envelope-scene` `02-hero-feet` `03-blessings-paper` `04-kolam-ritual` `05-mandap-sunset` `06-celebrations-paper` `07-venue-lawns`, each as `{name}.webp` (~1024px wide) **and** `{name}-720.webp` (720px wide)
- `images/og-cover.jpg`, `images/og-cover-en.jpg`: share cards
- `favicon.svg`
- the audio file named in the invite's `music` field (e.g. `audio/kudmayi.mp3`)

**Image size:** compress every `.webp` before committing: `cwebp -q 72 -alpha_q 85 -m 6 -sharp_yuv in.webp -o out.webp`. Never ship an image much wider than it's shown (2× its display width at most).

## New design (rare)

Only when no design fits. Add `templates/{design}/` with `invite.tsx` (server component exporting `Invite`, `css`, `fonts`, `icon`, `themeColor`), `behaviour.tsx` (`"use client"`, all DOM effects, cleans up on unmount), `types.ts` (text type extends `InviteText` from `templates/types.ts`), and `public/templates/{design}.css`. Register it in `templates/index.ts` (the `templates` map and the `Invite` union).

## Don't

- Don't import CSS in a template (it would ship to every invite); use `public/templates/{design}.css`.
- Don't put couple-specific paths or text in a template; pass them through the invite data or `base`.
- Don't put phone numbers or emails in invite files.
