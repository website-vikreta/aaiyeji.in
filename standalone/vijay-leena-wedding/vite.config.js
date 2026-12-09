import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Standalone build, served by the aaiyeji Next app (see the rewrites in next.config.ts):
//   /to-vijay-leena-wedding     -> index.html    (Marathi, default)
//   /to-vijay-leena-wedding/en  -> en/index.html (English)
export default defineConfig({
  appType: 'mpa', // two real HTML pages, no SPA fallback
  base: '/to-vijay-leena-wedding/',
  build: {
    // The page relies on container query units, individual transform properties
    // (translate/rotate/scale) and scroll-driven animation, all Safari 16+/Chrome 108+.
    // A lower CSS target makes the minifier rewrite those into broken `transform` rules.
    target: ['es2020', 'safari16', 'chrome108', 'firefox110'],
    cssTarget: ['safari16', 'chrome108', 'firefox110'],
    outDir: '../../public/to-vijay-leena-wedding',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        mr: resolve(import.meta.dirname, 'index.html'),
        en: resolve(import.meta.dirname, 'en/index.html'),
      },
    },
  },
});
