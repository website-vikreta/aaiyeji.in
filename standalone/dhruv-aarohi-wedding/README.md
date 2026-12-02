# Gujarati wedding invitation (Hindi + English)

Vite + vanilla JS + CSS, Pichwai-style artwork. Same setup as
`standalone/rutika-abhishek-wedding`: built into `public/<slug>/` and served by the
Next app through rewrites in `../../next.config.ts`.

| URL | Language |
|---|---|
| `/to-dhruv-aarohi-wedding` | Hindi (default) |
| `/to-dhruv-aarohi-wedding/en` | English |

```bash
npm install
npm run dev     # http://localhost:5173/to-dhruv-aarohi-wedding/ (and /en/)
npm run build   # writes ../../public/to-dhruv-aarohi-wedding
```

Commit the built `public/to-dhruv-aarohi-wedding` output along with the source.

- **Text, names, dates, dress codes:** `src/content.js` (placeholders for now).
- **Artwork:** `public/img/*.webp` (transparent cut-outs; any missing file just hides that layer).
- **Music:** drop `public/audio/music.m4a` (or `.mp3`); the music button appears only when the file exists.
- **Slug format:** `to-<groom>-<bride>-wedding`. To rename it, change `base` + `outDir` in
  `vite.config.js`, the two rewrites in `../../next.config.ts`, and the `og:image` URL in both HTML files.
