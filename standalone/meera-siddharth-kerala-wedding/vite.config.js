import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: '/to-meera-siddharth-kerala-wedding/',
plugins: [react()],
  build: {
    outDir: '../../public/to-meera-siddharth-kerala-wedding',
    emptyOutDir: true,
  },
});
