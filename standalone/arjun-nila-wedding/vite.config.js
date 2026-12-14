import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/to-arjun-nila-wedding/',
plugins: [react()],
  build: { outDir: '../../public/to-arjun-nila-wedding', emptyOutDir: true },
})
