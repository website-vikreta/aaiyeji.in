import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// One template (index.html), two pages: Hindi at / and English at /en. All copy lives in wedding.json.
// en/index.html is only an entry point; its content is replaced by the filled template.
const here = import.meta.dirname;
const read = (f) => readFileSync(resolve(here, f), 'utf8');
const pages = {
  name: 'language-pages',
  transformIndexHtml: {
    order: 'pre',
    handler(_, ctx) {
      const all = JSON.parse(read('wedding.json'));
      const copy = { ...all.all, ...(ctx.path.includes('/en/') ? all.en : all.hi) };
      const fill = (text) =>
        text.replace(/\{\{(\w+)\}\}/g, (_m, key) => {
          if (!(key in copy)) throw new Error(`wedding.json has no "${key}"`);
          return fill(copy[key]);
        });
      return fill(read('index.html'));
    },
  },
};

// Served by the aaiyeji Next app at /preview/to-chandni-mitesh-wedding (rewrites in its next.config.ts).
export default defineConfig({
  plugins: [pages],
  base: '/preview/to-chandni-mitesh-wedding/',
  build: {
    target: ['es2018', 'safari13', 'chrome80'],
    outDir: '../../public/preview/to-chandni-mitesh-wedding',
    emptyOutDir: true,
    rollupOptions: { input: [resolve(here, 'index.html'), resolve(here, 'en/index.html')] },
  },
});
