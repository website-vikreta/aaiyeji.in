import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/to-aarav-meera-rajbagh-wedding/',
plugins: [react()],
  build: { outDir: '../../public/to-aarav-meera-rajbagh-wedding', emptyOutDir: true },
})
