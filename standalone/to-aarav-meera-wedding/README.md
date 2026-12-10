# The Celebration Begins — Aaiyeji Demo

A contemporary, colourful Indian digital wedding invitation website built for **Aaiyeji** using **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Three.js / React Three Fiber**.

Demo Couple: **Aarav & Meera** · **15 February 2027** · **Jaipur, Rajasthan**

---

## Sections & Interactions

1. **The Opening Experience** (`src/components/sections/OpeningSection.tsx`, `src/components/three/OpeningScene3D.tsx`) — Interactive 3D wedding rings & matte clay flowers with pointer parallax; tapping the rings or **View Invitation** parts the rings to reveal the stationery.
2. **The Invitation** (`src/components/sections/InvitationSection.tsx`) — Printed-stationery editorial spread with couple portrait and formal wording.
3. **Their Story** (`src/components/sections/StorySection.tsx`) — Overlapping multi-size photo collage with interactive milestone selection.
4. **Wedding Celebrations** (`src/components/sections/CelebrationsSection.tsx`) — Five asymmetrical mini wedding invitations (`Haldi`, `Mehendi`, `Sangeet`, `Wedding`, `Reception`) expanding into full function views.
5. **Wedding Countdown** (`src/components/sections/CountdownSection.tsx`) — Oversized editorial serif countdown updating every second with `.ics` and Google Calendar integration.
6. **The Venue** (`src/components/sections/VenueSection.tsx`) — Illustrated Jaipur map graphic (`JaipurMapSvg`), venue photography, and Google Maps **Get Directions**.
7. **Photo Gallery** (`src/components/sections/GallerySection.tsx`, `src/components/gallery/GalleryLightbox.tsx`) — Scrapbook collage with lightbox, keyboard navigation, and mobile swipe gestures.
8. **RSVP** (`src/components/sections/RsvpSection.tsx`, `src/lib/rsvp.ts`) — Validated RSVP form with animated confirmation, structured for Firebase/Supabase integration.
9. **Send Your Blessings** (`src/components/sections/BlessingsSection.tsx`) — Digital keepsake wish composer with stationery stickers and live preview.
10. **Closing** (`src/components/sections/ClosingSection.tsx`, `src/components/three/ClosingFloral3D.tsx`) — 3D floral bouquet & rings finale with WhatsApp sharing, calendar save, and replay trigger.

---

## Customising Content

- Couple details, copy, venue & wishes: `src/config/wedding.ts`
- Five celebration schedules & palettes: `src/data/events.ts`
- Gallery images & captions: `src/data/gallery.ts`

---

## Local Development & Build

```bash
npm install
npm run dev
npm run build
```

Ready for Vercel static deployment (`dist/`).
