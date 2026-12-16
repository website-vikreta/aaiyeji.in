import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: '/to-ananya-devdatta-wedding/',
plugins: [react()],
  build: {
    outDir: '../../public/to-ananya-devdatta-wedding',
    emptyOutDir: true,
  },
});
