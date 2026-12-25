# Case studies (`/case-studies`)

Real client weddings told as a story. Read this before touching `lib/case-studies.ts` or the pages in `app/(site)/case-studies/`.

## How a story is put together

One entry in `stories` in `lib/case-studies.ts`, keyed by the couple's `slug` in `lib/demos.ts`. Everything else is reused, never typed twice:

- From `lib/demos.ts` (the `kind: "client"` entry): couple, design name, culture, languages, description, highlights, package, screenshots.
- From `lib/reels.ts` (matched by the invite link `/to-<slug>-wedding`): place (`relation`), portrait photo (`src`), the couple's quote.
- Only in `lib/case-studies.ts`: `brief` (what the couple asked for) and `outcome` (how it went).

That one entry also creates the page, its OG card, the sitemap and llms.txt lines, and the "Read their story" link on `/demo/<slug>`.

## Rules

- **Real clients only, with the couple's OK** (the same OK as `/demo`). The slug must be a `kind: "client"` entry; the build fails otherwise.
- **Nothing invented.** `brief` and `outcome` hold only what the couple told us or numbers we really have (delivery time, guests, RSVPs). Leave a field out when unsure: its section hides.
- **Place, never venue.** The place comes from `reels` and follows `.ai/standards/testimonials.md`.
- **No prices on the OG card** (the font has no ₹).

## Adding one

1. The couple is already in `lib/demos.ts` (kind "client") and, for photo and place, in `lib/reels.ts`.
2. Add `{ slug, brief?, outcome? }` to `stories`.
3. Open `/case-studies/<slug>` and its OG card (`og:image` URL) before the PR.
