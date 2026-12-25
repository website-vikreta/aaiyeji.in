# Command Recipe: new-invite

> Start a wedding invitation website with the skeleton every Aaiyeji invite shares, then design it. Applies to every person and every AI tool.

## Trigger

"Let's build a Marathi wedding invitation", "make a demo for Rahul & Priya", or bringing an invite in from another repo.

## The skeleton (never changes)

| Part | Rule |
|---|---|
| Route | `https://aaiyeji.in/to-<name>-<name>-wedding/`. Fixed for good once shared. |
| Source | `standalone/<slug>-wedding/` |
| Build | `public/to-<slug>-wedding/` (committed) |
| Favicon | `/brand-assets/aaiyeji-favicon.svg`, never the couple's emblem |
| Footer | **Made with love by [Aaiyeji.in](https://aaiyeji.in)**, linked, on every page |
| Languages | The couple's language on `/`, English on `/en/`, each linking to the other. English-only invites serve the same page at `/en/`. |
| SEO | Title, description, canonical, `og-image.jpg` (1200 x 630), correct `<html lang>` |

Only the design is free: colours, fonts, opening, art, sections, motion. Two invites must not look alike.

## Steps

### 1. Ask only what is missing
- Both names, wedding culture, the couple's language, date and city.
- Demo or real client? For a demo, make up believable names, dates and venues, and no phone numbers. For a client, use only details they gave.

### 2. Branch, then route
- Branch from the active release: `git fetch origin && git checkout -b feat/<slug>-wedding origin/releases/YYYY-MM`.
- `scripts/new-invite.sh <slug> <language>`, for example `scripts/new-invite.sh rahul-priya mr`. It refuses a taken URL, copies `standalone/_template`, and adds the route to `next.config.ts`.

### 3. Content
- Fill `wedding.json`: all words, names and dates live there, for each language. No `TODO` may be left.
- `languages` keys become the pages. `index.html` is the one page for every language: `{{key}}` prints a value from `wedding.json`.

### 4. Design
- Look at the live designs on `/demo` first, and pick a direction that is not there yet. Agree it with the user before building.
- Phone first (360 to 430 px), then laptop. Sound only after a tap. Respect reduced motion.
- Need React? Use the `vite.config.js` of `standalone/arjun-nila-wedding` with this slug, and keep the table above.
- Images: WebP, each under 300 KB, hero under 150 KB, `loading="lazy"` with width and height below the first screen.

### 5. Build and look
- `npm install && npm run build` inside `standalone/<slug>-wedding`.
- Open every page at 390 px and 1440 px, tap through the opening, and scroll to the footer.
- Save `public/og-image.jpg` (1200 x 630, opened invite, names readable) and build again.
- Two languages: `git add -f public/to-<slug>-wedding/en/index.html`. Without it, `/en/` is a 404 on the live site.

### 6. List it
- Follow `.ai/standards/designs.md`: screenshots, then `lib/demos.ts`. Demos also get an entry in `lib/client-sites.ts`. Real weddings only with the couple's OK.

### 7. Check and PR
- `scripts/check-invite.sh <slug>` must print `OK`, and `.claude/skills/invite-standards/SKILL.md` must be true. GitHub runs the same check on every new invite.
- Then follow `.ai/commands/push.md`.

## Bringing in an invite from another repo

Do not run the script. Read its `package.json` for install scripts first, copy the source to `standalone/<slug>-wedding`, set the base path and output folder to the table above, and add the slug to `next.config.ts` (`singlePageInvites` or `twoLanguageInvites`). File paths must start with `/to-<slug>-wedding/`, not be relative. Remove its own favicon, made-up phone numbers and em dashes, then continue from step 5.
