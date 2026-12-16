# Aditya & Sayali · शुभ विवाह (Aaiyeji Puneri Template)

A mobile-first, bilingual (Marathi `/mr` and English `/en`) digital wedding invitation built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion.

## 1. Customizing for a New Couple (`content/invite.config.ts`)

All text, schedule events, venue details, metadata, and asset paths live in `content/invite.config.ts`.

Edit `INVITE_CONFIG` to update:
- `locales.mr` & `locales.en`: Couple names, opening invocation, blessing lines, gate prompt, two-day event schedule, four-line poem, thank-you text, and family name.
- `venue`: `name`, `address`, and `mapUrl` for both languages.
- `calendarEvent`: `startIso`, `endIso`, `summary`, and `description` used by the client-side `.ics` calendar generator (`lib/ics.ts`).
- `brand`: Footer brand name and link (`https://aaiyeji.in`).

## 2. Swapping Images & Music

- **Images (`/public/img/`)**: Replace any `.webp` file keeping the same filename (`foliage.webp`, `emblem.webp`, `door.webp`, `bells.webp`, `ganpati.webp`, `paithani-border.webp`, `vitthal-rukmini.webp`, `couple.webp`, `dhol-tasha.webp`, `wada-skyline.webp`) and add `og.webp` (`1200x630`) for link previews.
- **Music (`/public/audio/music.m4a`)**: Drop your audio file at `public/audio/music.m4a`. If the file is missing, the site hides the floating mute/unmute toggle without errors.
- **Theme Tokens**: Colors and font variables live in `app/globals.css` (`:root`) and `tailwind.config.ts`.

## 3. Deploying to Vercel (No GitHub Needed)

```bash
npm install
npm run build
npx vercel@latest --prod
```
