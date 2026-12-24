# Pruthviraj & Tejal: Rajasthani wedding invite

Vite + plain JS, no backend. One page serves `/to-pruthviraj-tejal-wedding` and `/en`; the page picks Hindi or English from the URL.

- Markup: `index.html`. All copy, dates and event list: `src/content.js`. Behaviour (sliding jaali doors + camera flight, stars, scratch card, countdown, RSVP via WhatsApp): `src/main.js`. Styles: `src/style.css`.
- Images and music: `public/`. Raw art goes in `art-src/*.png` (prompts: `IMAGE-PROMPTS.md`); `python3 art-src/prep.py` hides the Gemini mark, keys out the green screen and writes `public/img/*.webp`.

```bash
npm install
npm run build   # writes public/to-pruthviraj-tejal-wedding in the main app
```
