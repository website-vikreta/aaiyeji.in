# Testimonials ("See them come alive")

How to add a real couple to the testimonial slider on the homepage. Read this before touching `lib/reels.ts` or adding a photo for it. Applies to every person and every AI tool.

## Where things go

| What | Where |
|---|---|
| The entry (names, place, quote, link) | `lib/reels.ts`, one object in `reels`. The order there is the order in the slider. |
| The photo | `public/site/clients/<bride>-<groom>/cover-720.webp`, the same pair of names as the invite's URL (`/to-leena-vijay-wedding` → `leena-vijay/`). |
| Card size, slider, fonts | `components/site/sections/reels.tsx`. Never change it for one couple. |

## Who can be added

- **Only real clients, with the couple's OK** to show their invite on our site. No demos and no samples: a design built for practice (for example "Raghav & Dhani") is not a testimonial.
- **The invite must be live.** Open `https://aaiyeji.in/to-<slug>-wedding/` and check it loads before adding the card. A card that leads to a 404 is worse than no card.

## The photo

- **Upright (portrait), 9:16.** The card is a 9:16 frame and crops anything else from the centre. A landscape banner (WhatsApp preview, OG image) gets cut and loses the names, so do not use one.
- **Best:** the couple holding a phone with their invite, or a real wedding photo. **Next best:** a phone screenshot of the invite's first screen (names visible, nothing covering them).
- **Crop out phone chrome:** status bar, browser address bar, our music button if it sits over the names.
- **Size:** 720 px wide WebP at quality 82, normally 60–150 KB, never above 250 KB:

  ```sh
  cwebp -q 82 -resize 720 0 input.png -o public/site/clients/<bride>-<groom>/cover-720.webp
  ```

## The text on the card

- **`title`:** both first names the way the invite writes them in English, joined with `&`: `"Leena & Vijay"`. Bride first unless the invite puts the groom first.
- **`relation`:** where they are from, as a place people recognise. Never the venue, hall, lawn, street or full address.
  - Format: `District, State` (`"Pune, Maharashtra"`, `"Bharuch, Gujarat"`), or `Town, District` when the town is well known (`"Butibori, Nagpur"`).
  - South India and other regions follow the same rule: `"Chennai, Tamil Nadu"`, not the temple or hall name.
  - In English, even when the invite is in Marathi or Gujarati (`Nagpur`, not `नागपूर`).
  - Do not write a role here (`"Bride and Groom"`): it reads like a place.
- **`invite`:** the live link, path only, with the trailing slash, in the language the photo shows: `"/to-leena-vijay-wedding/"` (Marathi) or `"/to-dhaval-vaishali-wedding/en/"` (English).

## Feedback (`quote`)

- **Only their own words**, copied from what they actually sent (WhatsApp, email, a review), with their OK to show it. Never write, invent, polish or "improve" a quote.
- **Allowed edits:** capital letters, an obvious typo, extra spaces. Nothing else: no added words, no merged messages, no translation without saying so.
- **No quotes inside the text:** the card adds the curly quotes itself.
- **Length:** up to about 200 characters fits the card on every screen. If the message is longer, ask the couple which part to use; do not cut it yourself in a way that changes the meaning.
- **No feedback yet?** Leave `quote` out. The card shows the names and place only, which is fine.
- Keep the screenshot of the original message with the project files, so anyone can check the quote later.

## Example

```ts
{
  src: "/site/clients/leena-vijay/cover-720.webp",
  title: "Leena & Vijay",
  relation: "Butibori, Nagpur",
  invite: "/to-leena-vijay-wedding/",
  quote: "We are truly happy with this invitation site. It looks very beautiful and elegant. Thank you for your wonderful work and creativity.",
},
```

## Before you push

1. `npx tsc --noEmit` passes.
2. Look at the slider at 390 px (phone) and 1280 px (laptop): the names are readable, the quote fits inside the card, the photo is not cut at the names.
3. Tap the card: the invite opens on aaiyeji.in.
4. Aim for at least five different couples, so the same couple does not show twice on a laptop screen.
