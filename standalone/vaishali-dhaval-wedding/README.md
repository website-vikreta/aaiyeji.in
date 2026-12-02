# Vaishali & Dhaval wedding invitation

Pichwai-style animated invitation from the bride's side (Vaishali first). Vite + vanilla JS, no backend.

- `/to-vaishali-dhaval-wedding` is Hindi (default), `/to-vaishali-dhaval-wedding/en` is English.
- All text, dates, maps link and share URL live in `src/content.js`.
- Share cards (`public/img/og*.jpg`) are generated with `node tools/og.mjs`.

```bash
cd standalone/vaishali-dhaval-wedding
npm install
npm run build   # writes the static site to public/to-vaishali-dhaval-wedding (served by the Next app via rewrites in next.config.ts)
```
