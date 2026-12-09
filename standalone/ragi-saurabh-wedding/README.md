# Ragi & Saurabh: Bollywood Premiere (private preview)

Next.js static export (React + Framer Motion), served at `/preview/to-ragi-saurabh-wedding` (also `/to-ragi-saurabh-wedding`).

- Page: `src/app/page.tsx`, metadata: `src/app/layout.tsx`, content: `src/data/wedding.ts`, components in `src/components/`.
- Images: `public/images/` (paths in code include the `/preview/to-ragi-saurabh-wedding` base).

```bash
npm install
npm run build   # next build, then copies out/ to public/preview/to-ragi-saurabh-wedding in the main app
```
