import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: '/to-tara-kabir-wedding/',
plugins: [react()],
  build: {
    outDir: '../../public/to-tara-kabir-wedding',
    emptyOutDir: true,
  },
});
