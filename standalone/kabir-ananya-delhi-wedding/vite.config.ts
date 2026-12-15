import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/to-kabir-ananya-delhi-wedding/',
plugins: [react()],
  server: {
    port: 4040,
    strictPort: true,
  },
  build: { outDir: '../../public/to-kabir-ananya-delhi-wedding', emptyOutDir: true },
})
