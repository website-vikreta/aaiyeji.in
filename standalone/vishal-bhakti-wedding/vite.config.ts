import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Layers on screen in the first frame (opening backdrop = walk at p 0). Preloading them from the
// HTML starts the downloads in parallel with the JS bundle instead of after it runs.
// AVIF preloads carry type=, so browsers without AVIF skip them (they get WebP from the app).
const FIRST_FRAME: { name: string; ext: 'avif' | 'webp'; media?: string }[] = [
  { name: 'walk-sky-mobile', ext: 'webp', media: '(max-aspect-ratio: 1/1)' },
  { name: 'walk-sky-desktop', ext: 'webp', media: '(min-aspect-ratio: 1/1)' },
  { name: 'walk-colonnade-left', ext: 'avif' },
  { name: 'walk-arch-fg-left', ext: 'avif' },
  { name: 'walk-garland-canopy', ext: 'avif' },
  { name: 'walk-mandap', ext: 'avif' },
  { name: 'walk-keystone-bouquet', ext: 'avif' },
  { name: 'walk-capital-bouquet', ext: 'avif' },
  { name: 'ganesh-emblem', ext: 'webp' },
];

const preloadFirstFrame = (): Plugin => ({
  name: 'preload-first-frame',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const base = '/to-vishal-bhakti-wedding/';
    const files = Object.keys(bundle);
    const links = FIRST_FRAME.map(({ name, ext, media }) => {
      const file = files.find((f) => f.startsWith(`assets/${name}-`) && f.endsWith(`.${ext}`));
      if (!file) throw new Error(`preload: no asset for ${name}.${ext}`);
      return `<link rel="preload" as="image" href="${base}${file}" type="image/${ext}"${media ? ` media="${media}"` : ''} fetchpriority="high">`;
    }).join('');
    for (const f of Object.values(bundle)) {
      if (f.type === 'asset' && f.fileName.endsWith('.html')) {
        f.source = String(f.source).replace('<title>', `${links}<title>`);
      }
    }
  },
});

// Standalone build, served by the aaiyeji Next app:
//   /to-vishal-bhakti-wedding     -> index.html    (Marathi, default)
//   /to-vishal-bhakti-wedding/en  -> en/index.html (English)
export default defineConfig({
  plugins: [react(), tailwindcss(), preloadFirstFrame()],
  base: '/to-vishal-bhakti-wedding/',
  build: {
    outDir: '../../public/to-vishal-bhakti-wedding',
    emptyOutDir: true,
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        mr: resolve(import.meta.dirname, 'index.html'),
        en: resolve(import.meta.dirname, 'en/index.html'),
      },
    },
  },
});
