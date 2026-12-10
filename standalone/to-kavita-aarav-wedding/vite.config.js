import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/to-kavita-aarav-wedding/',
plugins: [react()],
  build: { outDir: '../../public/to-kavita-aarav-wedding', emptyOutDir: true },
});
