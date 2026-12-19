import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Standalone build, served by the aaiyeji Next.js app:
//   /to-ajinkya-sakshi-wedding     -> index.html    (Marathi, default)
//   /to-ajinkya-sakshi-wedding/en  -> en/index.html (English)
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/to-ajinkya-sakshi-wedding/',
  build: {
    outDir: '../../public/to-ajinkya-sakshi-wedding',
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
