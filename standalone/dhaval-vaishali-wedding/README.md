# Dhaval & Vaishali wedding invitation

Pichwai-style animated invitation, groom first (Dhaval's name always comes first). Vite + plain JS, no backend.

- `/to-dhaval-vaishali-wedding` = `index.html` (Hindi, default), `/to-dhaval-vaishali-wedding/en` = `en/index.html` (English). Edit text in both.
- Events, venue, home address + phone numbers, मीठी मनुहार: in the HTML. Styles: `src/style.css` (inlined into each page at build). Behaviour (gate, music, reveal): `src/main.js`.
- Images, phone-size copies (`img/m/`), music and fonts: `public/`. Asset paths start at `/` (Vite adds the `/to-dhaval-vaishali-wedding/` base).

```bash
npm install
npm run build   # writes public/to-dhaval-vaishali-wedding in the main app
```
