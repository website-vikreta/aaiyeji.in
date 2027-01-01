import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Standalone build, served by the aaiyeji Next.js app:
//   /to-nitiraj-pooja-wedding              -> index.html              (Marathi, full 5-event invite)
//   /to-nitiraj-pooja-wedding/en           -> en/index.html           (English, full 5-event invite)
//   /to-nitiraj-pooja-wedding/reception    -> reception/index.html    (Marathi, Wedding & Reception only)
//   /to-nitiraj-pooja-wedding/reception/en -> reception/en/index.html (English, Wedding & Reception only)
export default defineConfig({
  plugins: [react()],
  base: '/to-nitiraj-pooja-wedding/',
  build: {
    outDir: '../../public/to-nitiraj-pooja-wedding',
    emptyOutDir: true,
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        mr: resolve(import.meta.dirname, 'index.html'),
        en: resolve(import.meta.dirname, 'en/index.html'),
        reception: resolve(import.meta.dirname, 'reception/index.html'),
        receptionEn: resolve(import.meta.dirname, 'reception/en/index.html'),
      },
    },
  },
});
