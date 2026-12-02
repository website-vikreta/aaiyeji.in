import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Standalone build, served by the aaiyeji Next app:
//   /to-vaishali-dhaval-wedding     -> index.html    (Hindi, default)
//   /to-vaishali-dhaval-wedding/en  -> en/index.html (English)
export default defineConfig({
  base: '/to-vaishali-dhaval-wedding/',
  build: {
    // The page relies on container query units, individual transform properties
    // (translate/rotate/scale) and scroll-driven animation, all Safari 16+/Chrome 108+.
    // A lower CSS target makes the minifier rewrite those into broken `transform` rules.
    target: ['es2020', 'safari16', 'chrome108', 'firefox110'],
    cssTarget: ['safari16', 'chrome108', 'firefox110'],
    outDir: '../../public/to-vaishali-dhaval-wedding',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        hi: resolve(import.meta.dirname, 'index.html'),
        en: resolve(import.meta.dirname, 'en/index.html'),
      },
    },
  },
});
