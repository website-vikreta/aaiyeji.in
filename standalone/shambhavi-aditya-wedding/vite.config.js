import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: '/to-shambhavi-aditya-wedding/',
plugins: [react()],
  build: {
    outDir: '../../public/to-shambhavi-aditya-wedding',
    emptyOutDir: true,
  },
});
