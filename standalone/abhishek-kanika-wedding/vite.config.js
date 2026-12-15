import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/to-abhishek-kanika-wedding/',
plugins: [react()],
  build: { outDir: '../../public/to-abhishek-kanika-wedding', emptyOutDir: true },
});
