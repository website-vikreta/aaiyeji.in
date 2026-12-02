import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Standalone build, served by the aaiyeji Next app (rewrites in ../../next.config.ts):
//   /gujarati-wedding     → index.html    (Hindi, default)
//   /gujarati-wedding/en  → en/index.html (English)
// Gujarati look, Hindi + English copy. Rename the slug here and in next.config.ts
// once the couple's names are final, e.g. to-<bride>-<groom>-wedding.
export default defineConfig({
  base: '/gujarati-wedding/',
  build: {
    // Lowers modern CSS/JS so older iOS/Android browsers render it.
    target: ['es2018', 'safari13', 'chrome80'],
    cssTarget: ['safari13', 'chrome80'],
    outDir: '../../public/gujarati-wedding',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        hi: resolve(import.meta.dirname, 'index.html'),
        en: resolve(import.meta.dirname, 'en/index.html'),
      },
    },
  },
});
