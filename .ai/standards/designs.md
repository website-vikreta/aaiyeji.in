# Designs (the /designs page)

How to add an invitation design to the design list at `/demo`. Read this before touching `lib/demos.ts` or `public/site/demos/`. Applies to every person and every AI tool.

One entry in `lib/demos.ts` shows up everywhere on its own: the `/demo` grid and its filter chips, its own page at `/demo/<slug>`, the enquiry form's "Design" list, homepage `#designs` (`Find your perfect invite`) and `heroDemos` (top featured items in `demos`), and (`samples` / `kind: "demo"` only) "How it works" and the footer's "Popular designs". Never hand-edit those places for one design.

## What can be listed

- **The invite must be live first.** It is built in the `aaiyeji.in` repo (`standalone/<slug>-wedding`, served at `https://aaiyeji.in/to-<slug>-wedding/`). Open that link and check it loads before adding the entry. No live invite, no card.
- **Demo** (`kind: "demo"`): a design with made-up names, built to show the style. Any finished, working demo can go in.
- **Real wedding** (`kind: "client"`): only with the couple's/user's OK. Always append new real weddings at the **end of the client entries in `demos` in `lib/demos.ts`** (after the last existing `kind: "client"` entry and before the `kind: "demo"` entries). Keep **Jitesh & Khushbu (`khushbu-jitesh`) first** so `/demo`, homepage `#designs` (`Find your perfect invite`), and the hero fan always open on Jitesh & Khushbu and add new client projects at the end.
- **Not listed:** half-built designs, copies of another company's design, anything whose link 404s.

## Where things go

| What | Where |
|---|---|
| The entry | `lib/demos.ts`, one object in `demos`. Clients first, then demos; the order is the order on the page. |
| Phone screenshot | `public/site/demos/<slug>.webp`, 600 × ~1070 px (phone, 9:16). |
| Laptop screenshot | `public/site/demos/<slug>-desktop.webp`, 1200 × 750 px (16:10). |
| Cards, page layout | `components/site/design-grid.tsx`, `app/(site)/demo/`. Never change them for one design. |

`<slug>` is the couple part of the invite URL: `/to-meera-kabir-wedding/` → `meera-kabir`. Lowercase, hyphens, no spaces.

## Screenshots

- Take both from the **live invite's first screen**, after its opening animation has settled, with no browser bar, no cookie or music pop-up, and the names readable.
- **Phone:** a 390 × 695 window at 2× (or a real phone screenshot), resized to 600 wide. **Laptop:** a 1440 × 900 window, resized to 1200 × 750.
- WebP at quality 80–82. Keep the phone shot under ~100 KB and the laptop shot under ~150 KB:

  ```sh
  cwebp -q 82 -resize 600 0 phone.png -o public/site/demos/<slug>.webp
  cwebp -q 82 -resize 1200 750 laptop.png -o public/site/demos/<slug>-desktop.webp
  ```

## The fields

| Field | Rule | Example |
|---|---|---|
| `slug` | As above. Must match both screenshot names. | `"meera-kabir"` |
| `name` | The design's own name, 2–4 words, Title Case. Not the couple's names. | `"Indigo & Terracotta"` |
| `couple` | The names on the invite, joined with `&`. | `"Meera & Kabir"` |
| `lang` | Languages the invite really has, joined with ` + `. | `"Marathi + English"` |
| `culture` | One word for the wedding culture. It becomes a filter chip and the "<culture> wedding" badge, so reuse an existing value (Marathi, Rajasthani, Tamil, Punjabi, ...) instead of a near-duplicate. | `"Rajasthani"` |
| `description` | One or two plain sentences on what a guest sees, in order. About 140–200 characters; the card cuts it after two lines. No hype words ("stunning", "magical"). | `"An editorial Jodhpur celebration in indigo and terracotta: a folio cover, postcard love story, ceremony cards and a keepsake guest pass."` |
| `features` | 3–4 short names of the invite's own sections. | `["Folio cover", "Postcard story", "Ceremony cards", "Guest pass"]` |
| `bg` | The invite's main background colour, as hex; it frames the phone. | `"#2c3a5c"` |
| `light` | `true` if `bg` is dark (white status bar on the phone), `false` if light. | `true` |
| `kind` | `"demo"` or `"client"` (with permission). | `"demo"` |
| `occasion` | Only if it is not a wedding, in Title Case; it replaces the word "wedding" everywhere. | `"Jawal (First Haircut)"` |
| `noindex` | `true` keeps `/demo/<slug>` out of Google and the sitemap. Use it when a child is named. | `true` |
| `href` | Only if the link is not `/to-<slug>-wedding/`, for example the English page. | `"/to-rutika-abhishek-wedding/en/"` |

The price on every design page is Signature ₹1,999 and comes from `lib/pricing.ts`; never write a price in a design entry.

## Before you push

1. `npx tsc --noEmit` passes.
2. `/demo` at 390 px and 1280 px: the card shows both screenshots, the badge reads right, the new culture chip (if any) filters correctly.
3. `/demo/<slug>` opens, "Live demo" opens the live invite in the phone popup (never link to an invite URL from the site; use `DemoButton`), "Choose this" opens the enquiry form with the design picked.
4. Verify `khushbu-jitesh` is still first in `demos`, the new client entry sits at the end of the client group, and homepage hero (`heroDemos`) and `#designs` look right; if it is `kind: "demo"`, check the footer's "Popular designs" too.
