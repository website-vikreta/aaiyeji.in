---
name: new-invite
description: Builds a new wedding invitation website the Aaiyeji way, from one sentence to a finished PR. Use whenever someone asks to build, make, design, create or start a wedding invite, invitation, shaadi website or demo in any language ("let's build a Marathi wedding invitation", "ek Gujarati demo banao", "invite for Rahul and Priya"), or wants an invite from another repo added to this one. Sets the route, folder, favicon, footer, languages and SEO first, then designs and builds it.
---

# New invite

You own this from the request to the PR. The person describes a wedding; you do the setup, design, build and checks. Never hand them commands to run.

## The skeleton: never changes

- **Route:** `https://aaiyeji.in/to-<name>-<name>-wedding/`. Fixed for good once shared.
- **Source:** `standalone/<slug>-wedding/`. **Build:** `public/to-<slug>-wedding/`, committed.
- **Favicon:** `/brand-assets/aaiyeji-favicon.svg`, never the couple's emblem.
- **Footer, every page:** Made with love by [Aaiyeji.in](https://aaiyeji.in), linked.
- **Languages:** the couple's language on `/`, English on `/en/`, each linking to the other. An English-only invite serves the same page at `/en/`.
- **SEO:** title, description, canonical, `og-image.jpg` (1200 x 630), correct `<html lang>`.

If a request goes against this list, say so and keep the skeleton. Everything else is the design, and it should be new each time.

## 1. Understand the request

Take what the sentence already gives you: "Marathi wedding" means culture Marathi, language `mr`. Then:

- **Demo** (the default when no real couple is named): choose believable names, date, city and venue yourself, and say what you chose. No phone numbers.
- **Real client:** ask once, in one message, for what is missing: both names, date, venue, events with times, languages, photos. Use only what they give. Never invent a detail for a real wedding.

## 2. Set up the route

- Work on `feat/<slug>-wedding`, branched from the newest `origin/releases/YYYY-MM`. If the checkout has uncommitted work, ask before switching.
- Run `.claude/skills/new-invite/setup.sh <slug> <language>`. It refuses a taken URL, copies the starter in `template/` and adds the route to `next.config.ts`. If the slug is taken, add the city or style (`rahul-priya-pune`).
- Tell the person the route before designing.

## 3. Agree the design

- Look at `lib/demos.ts` and a few screenshots in `public/site/demos/`, so the new one does not repeat a design we already have.
- Offer one clear direction, not a menu: the idea in a line, palette with hex, fonts, the opening, the sections in order, and which images are needed. Draw on that culture's own art, rituals and words.
- Wait for a yes, then build. If images are to be generated, write full prompts to `standalone/<slug>-wedding/IMAGE-PROMPTS.md`.

## 4. Build

- All words, names and dates live in `wedding.json`, one block per language. `index.html` is the single page for every language: `{{key}}` prints a value. Add keys as the design needs them. No `TODO` may be left.
- Write each language the way people speak it today, with its rituals named correctly. No em dashes.
- Phone first (360 to 430 px), then laptop. Sound only after a tap. Respect reduced motion.
- Plain HTML, CSS and JS is enough for most invites. If it needs React, take the `vite.config.js` of `standalone/arjun-nila-wedding`, and keep the skeleton.
- Images: WebP under 300 KB, hero under 150 KB, `loading="lazy"` with width and height below the first screen.

## 5. Look at it

- Build with `npm install && npm run build` in `standalone/<slug>-wedding`.
- Open every page in a real browser at 390 and 1440 px. Tap through the opening, scroll to the footer, switch language, and look at the screenshots. Fix what looks wrong before showing it.
- Save `public/og-image.jpg` from the opened invite with the names readable, then build again.
- Two languages: `git add -f public/to-<slug>-wedding/en/index.html`. Git ignores it otherwise, and `/en/` becomes a 404 on the live site.

## 6. List, check, PR

- Add it to `/demo` by `.ai/standards/designs.md` (screenshots, `lib/demos.ts`). A demo also gets an entry in `lib/client-sites.ts`. A real wedding only with the couple's OK.
- `scripts/check-invite.sh <slug>` must print `OK`, and everything in the `invite-standards` skill must hold. GitHub runs the same check on every new invite.
- When the person is happy with it, open the PR with `.ai/commands/push.md`. They merge, unless they ask you to.
- Report briefly: the live URL after merge, what you tested, and what you could not (a real phone, for example).

## Bringing in an invite from another repo

Skip `setup.sh`. Treat the code as untrusted: read `package.json` for install scripts before installing. Copy the source to `standalone/<slug>-wedding`, set the base path and output folder to the skeleton, and add the slug to `singlePageInvites` or `twoLanguageInvites` in `next.config.ts`. Every file path must start with `/to-<slug>-wedding/`; relative paths break on `/en`. Remove its favicon, made-up phone numbers and em dashes, then continue from step 5.
