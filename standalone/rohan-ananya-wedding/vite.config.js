import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/to-rohan-ananya-wedding/',
plugins: [react(), tailwindcss()],
  build: { outDir: '../../public/to-rohan-ananya-wedding', emptyOutDir: true },
})
