# abhishek-rutika-wedding invitation

Envelope invitation (Marathi default, English at `/en`). Vite + plain JS, no backend.

- `/to-abhishek-rutika-wedding` = `index.html` (Marathi), `/to-abhishek-rutika-wedding/en` = `en/index.html` (English). Edit text in both.
- Styles: `src/style.css` (inlined into each page at build). Behaviour (envelope, petals, music, reveal, parallax, image slots): `src/main.js`.
- Images, music, fonts: `public/`. Section images are loaded by JS from `data-img` (full `/to-abhishek-rutika-wedding/images/...` path, without `.webp`; JS adds `-720.webp` on 1x screens).

```bash
npm install
npm run build   # writes public/to-abhishek-rutika-wedding in the main app
```
