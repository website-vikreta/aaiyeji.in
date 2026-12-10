import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: '/to-diya-rohan-wedding/',
plugins: [react()],
  build: {
    outDir: '../../public/to-diya-rohan-wedding',
    emptyOutDir: true,
  },
});
