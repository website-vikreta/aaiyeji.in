# Sodi & Roshan: Rajasthani wedding invite

Vite + plain JS, no backend. One page serves `/to-sodi-roshan-wedding` and `/en`; the page picks Hindi or English from the URL.

- Markup: `index.html`. All copy, dates and event list: `src/content.js`. Behaviour (swinging doors + camera flight, scratch card, countdown): `src/main.js`. Styles: `src/style.css`.
- Images and music: `public/`. Reuses the first Pruthviraj & Tejal design; empty photo slots stay grey until photos are added in `src/content.js`. Parents, home towns, venue, dates and story are samples.

```bash
npm install
npm run build   # writes public/to-sodi-roshan-wedding in the main app
```
