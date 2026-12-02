# Gujarati-themed wedding invitation (Hindi + English)

Plain HTML + CSS + vanilla JS + inline SVG, built with Vite. Same setup as
`standalone/rutika-abhishek-wedding`, which is the reference for the envelope
opener, music, scroll reveal and painted fallback decor.

```bash
npm install
npm run dev     # local dev server
npm run build   # writes ../../public/gujarati-wedding, served at aaiyeji.in/gujarati-wedding (Hindi) and /gujarati-wedding/en (English)
```

Commit the built `public/gujarati-wedding` output along with the source, same as the other invitations.

When the couple's names are final, rename the slug `gujarati-wedding` in
`vite.config.js` and the rewrite in `../../next.config.ts`.
