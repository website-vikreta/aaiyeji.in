# Pruthviraj & Tejal: Rajasthani wedding invite

Vite + plain JS, no backend. One page serves `/to-pruthviraj-tejal-wedding` and `/en`; the page picks Hindi or English from the URL.

- Markup: `index.html`. All copy, dates and event list: `src/content.js`. Behaviour (doors, curtain, butterflies, scratch card, countdown, RSVP via WhatsApp): `src/main.js`. Styles: `src/style.css`.
- Images and music: `public/`.

```bash
npm install
npm run build   # writes public/to-pruthviraj-tejal-wedding in the main app
```
