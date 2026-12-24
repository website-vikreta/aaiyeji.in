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
//   /to-pruthviraj-tejal-wedding and /to-pruthviraj-tejal-wedding/en -> index.html
//   (the page switches language itself from the URL)
export default defineConfig({
  plugins: [inlineCss()],
  base: '/to-pruthviraj-tejal-wedding/',
  build: {
    // canvas curtain, offset-path butterflies and container units: modern browsers only
    target: ['es2020', 'safari16', 'chrome108', 'firefox110'],
    cssTarget: ['safari16', 'chrome108', 'firefox110'],
    outDir: '../../public/to-pruthviraj-tejal-wedding',
    emptyOutDir: true,
  },
});
