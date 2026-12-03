# Dhaval & Vaishali wedding invitation

Pichwai-style animated invitation, groom first (Dhaval's name always comes first). Vite + vanilla JS, no backend.

- `/to-dhaval-vaishali-wedding` is Hindi (default), `/to-dhaval-vaishali-wedding/en` is English.
- All text, dates, maps link and share URL live in `src/content.js`.
- Share cards (`public/img/og*.jpg`) are generated with `node tools/og.mjs`.

```bash
cd standalone/dhaval-vaishali-wedding
npm install
npm run build   # writes the static site to public/to-dhaval-vaishali-wedding (served by the Next app via rewrites in next.config.ts)
```
