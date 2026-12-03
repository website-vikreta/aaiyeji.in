import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Standalone build, served by the aaiyeji Next app:
//   /to-dhaval-vaishali-wedding     -> index.html    (Hindi, default)
//   /to-dhaval-vaishali-wedding/en  -> en/index.html (English)
export default defineConfig({
  base: '/to-dhaval-vaishali-wedding/',
  build: {
    // The page relies on container query units, individual transform properties
    // (translate/rotate/scale) and scroll-driven animation, all Safari 16+/Chrome 108+.
    // A lower CSS target makes the minifier rewrite those into broken `transform` rules.
    target: ['es2020', 'safari16', 'chrome108', 'firefox110'],
    cssTarget: ['safari16', 'chrome108', 'firefox110'],
    outDir: '../../public/to-dhaval-vaishali-wedding',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        hi: resolve(import.meta.dirname, 'index.html'),
        en: resolve(import.meta.dirname, 'en/index.html'),
      },
    },
  },
});
