import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Served by the aaiyeji Next.js app at /to-nikhil-sakshi-wedding (rewrites in next.config.ts)
  base: '/to-nikhil-sakshi-wedding/',
  build: {
    outDir: '../../public/to-nikhil-sakshi-wedding',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'framer-motion', 'lucide-react'],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
});
