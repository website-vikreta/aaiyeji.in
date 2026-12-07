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
//   /to-abhishek-rutika-wedding     → index.html    (Marathi, default)
//   /to-abhishek-rutika-wedding/en  → en/index.html (English)
export default defineConfig({
  plugins: [inlineCss()],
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
