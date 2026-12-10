# Leena & Vijay: Marathi + South Indian wedding invitation

Standalone site (not part of Aaiyeji). Vite + plain JS/CSS, no backend.
`/` is Marathi (default), `/en` is English. Also served at `/to-leena-vijay-wedding` and `/to-leena-vijay-wedding/en` through the `vercel.json` rewrites.

```bash
npm install
npm run dev      # http://localhost:5173/ (Marathi) and /en (English)
npm run build    # -> dist/
```

- **Text, dates, venues:** `index.html` (Marathi) and `en/index.html` (English). Edit both.
- **Artwork:** our own inline SVG in `src/art.js` (banana plants, bells, kalash, haldi bowl, lamp, gopuram, kolam).
- **Styles:** `src/style.css`. **Behaviour** (doors, countdown, reveal, music, RSVP): `src/main.js`.
- **RSVP:** opens WhatsApp with a ready message. Set `RSVP_PHONE` in `src/main.js` to the family's number; empty = the guest picks the chat.
- **Music:** drop `public/audio/music.mp3`; the music button appears only when the file exists.
- Details come from the family's intake form (row 3, 8 Dec 2026): Haldi 16 Jan 2027 7 PM at home, Wedding 17 Jan 2027 12:10 PM at Aai Sabhagruh, MIDC Butibori.
