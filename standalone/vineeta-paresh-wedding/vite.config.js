import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/to-vineeta-paresh-wedding/',
plugins: [react()],
  build: { outDir: '../../public/to-vineeta-paresh-wedding', emptyOutDir: true },
})
