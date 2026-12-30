import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/to-ananya-devansh-wedding/",
  build: {
    outDir: "../../public/to-ananya-devansh-wedding",
    emptyOutDir: true,
    assetsInlineLimit: 4096,
  },
});
