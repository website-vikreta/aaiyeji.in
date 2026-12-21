import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Served by the aaiyeji Next.js app at /to-sakshi-nikhil-wedding (rewrites in next.config.ts)
  base: '/to-sakshi-nikhil-wedding/',
  build: {
    outDir: '../../public/to-sakshi-nikhil-wedding',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'three-vendor': ['three'],
          'react-vendor': ['react', 'react-dom', 'framer-motion', 'lucide-react'],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
});
