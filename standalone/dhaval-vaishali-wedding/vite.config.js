import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Inline the built stylesheet into every page, so first paint needs no extra request.
const inlineCss = () => ({
  name: 'inline-css',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const css = Object.values(bundle).filter((f) => f.fileName.endsWith('.css'));
    for (const page of Object.values(bundle).filter((f) => f.fileName.endsWith('.html'))) {
      page.source = page.source.replace(/<link rel="stylesheet"[^>]*>/g, (tag) => {
        const c = css.find((f) => tag.includes(f.fileName));
        return c ? `<style>${c.source}</style>` : tag;
      });
    }
    for (const c of css) delete bundle[c.fileName];
  },
});

// Standalone build, served by the aaiyeji Next app:
//   /to-dhaval-vaishali-wedding     -> index.html    (Hindi, default)
//   /to-dhaval-vaishali-wedding/en  -> en/index.html (English)
export default defineConfig({
  plugins: [inlineCss()],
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
