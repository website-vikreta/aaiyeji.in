import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/to-ira-arjun-wedding/',
plugins: [react()],
  build: { outDir: '../../public/to-ira-arjun-wedding', emptyOutDir: true },
});
