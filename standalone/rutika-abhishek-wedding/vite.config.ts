import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Standalone build, served by the aaiyeji Next app at /to-rutika-abhishek-wedding
export default defineConfig({
  base: '/to-rutika-abhishek-wedding/',
  plugins: [react()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    outDir: '../../public/to-rutika-abhishek-wedding',
    emptyOutDir: true,
  },
});
