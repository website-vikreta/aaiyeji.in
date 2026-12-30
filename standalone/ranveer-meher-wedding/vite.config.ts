import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/to-ranveer-meher-wedding/',
  plugins: [react()],
  build: { outDir: '../../public/to-ranveer-meher-wedding', emptyOutDir: true },
});
