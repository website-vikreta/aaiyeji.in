import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/to-aadhya-arjun-wedding/",
  build: {
    outDir: "../../public/to-aadhya-arjun-wedding",
    emptyOutDir: true,
    assetsInlineLimit: 4096,
  },
});
