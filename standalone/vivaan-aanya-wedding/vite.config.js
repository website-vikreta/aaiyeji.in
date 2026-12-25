import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/to-vivaan-aanya-wedding/',
  plugins: [react()],
  build: { outDir: '../../public/to-vivaan-aanya-wedding', emptyOutDir: true },
})
