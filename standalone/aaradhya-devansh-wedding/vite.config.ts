import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/to-aaradhya-devansh-wedding/',
plugins: [react()],
  build: { outDir: '../../public/to-aaradhya-devansh-wedding', emptyOutDir: true },
})
