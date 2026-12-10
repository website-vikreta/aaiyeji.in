import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Standalone build, served by the aaiyeji Next app:
//   /to-vishal-bhakti-wedding     -> index.html    (Marathi, default)
//   /to-vishal-bhakti-wedding/en  -> en/index.html (English)
export default defineConfig({
  plugins: [react(), tailwindcss()],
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
