import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/to-aarav-ananya-wedding/',
plugins: [react(), tailwindcss()],
  build: {
    outDir: '../../public/to-aarav-ananya-wedding',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['framer-motion', 'gsap'],
        },
      },
    },
  },
});
