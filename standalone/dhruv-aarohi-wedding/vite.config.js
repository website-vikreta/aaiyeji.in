import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Standalone build, served by the aaiyeji Next app (rewrites in ../../next.config.ts):
//   /to-dhruv-aarohi-wedding     → index.html    (Hindi, default)
//   /to-dhruv-aarohi-wedding/en  → en/index.html (English)
// Gujarati look, Hindi + English copy. Slug format is to-<groom>-<bride>-wedding:
// rename it here (base + outDir) and in next.config.ts once the couple's names are final.
export default defineConfig({
  base: '/to-dhruv-aarohi-wedding/',
  build: {
    // Lowers modern CSS/JS so older iOS/Android browsers render it.
    target: ['es2018', 'safari13', 'chrome80'],
    cssTarget: ['safari13', 'chrome80'],
    outDir: '../../public/to-dhruv-aarohi-wedding',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        hi: resolve(import.meta.dirname, 'index.html'),
        en: resolve(import.meta.dirname, 'en/index.html'),
      },
    },
  },
});
