import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/to-kritika-rohan-jaipur-wedding/',
plugins: [react()],
  build: { outDir: '../../public/to-kritika-rohan-jaipur-wedding', emptyOutDir: true },
});
