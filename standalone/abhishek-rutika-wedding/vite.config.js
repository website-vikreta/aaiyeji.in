import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Standalone build, served by the aaiyeji Next app:
//   /to-abhishek-rutika-wedding     → index.html    (Marathi, default)
//   /to-abhishek-rutika-wedding/en  → en/index.html (English)
export default defineConfig({
  base: '/to-abhishek-rutika-wedding/',
  build: {
    // Lowers modern CSS/JS (e.g. `inset`) so older iOS/Android browsers render it.
    target: ['es2018', 'safari13', 'chrome80'],
    cssTarget: ['safari13', 'chrome80'],
    outDir: '../../public/to-abhishek-rutika-wedding',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        mr: resolve(import.meta.dirname, 'index.html'),
        en: resolve(import.meta.dirname, 'en/index.html'),
      },
    },
  },
});
