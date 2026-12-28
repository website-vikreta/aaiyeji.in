import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: '/to-kian-zara-wedding/',
  plugins: [react()],
  build: { outDir: '../../public/to-kian-zara-wedding', emptyOutDir: true },
});
