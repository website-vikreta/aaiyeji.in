import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/to-kritika-rohan-luxury-wedding/',
plugins: [react()],
  build: { outDir: '../../public/to-kritika-rohan-luxury-wedding', emptyOutDir: true },
});
