import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Standalone build, served by the aaiyeji Next.js app:
//   /to-sakshi-ajinkya-wedding     -> index.html    (Marathi, default)
//   /to-sakshi-ajinkya-wedding/en  -> en/index.html (English)
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/to-sakshi-ajinkya-wedding/',
  build: {
    outDir: '../../public/to-sakshi-ajinkya-wedding',
    emptyOutDir: true,
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        mr: 'index.html',
        en: 'en/index.html',
      },
    },
  },
});
