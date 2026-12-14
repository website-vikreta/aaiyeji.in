import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        puneri: {
          bg: "var(--color-bg)",
          bgDeep: "var(--color-bg-deep)",
          surface: "var(--color-surface)",
          purple: "var(--color-purple)",
          gold: "var(--color-gold)",
          marigold: "var(--color-marigold)",
          kumkum: "var(--color-kumkum)",
          ivory: "var(--color-ivory)",
          muted: "var(--color-muted)",
        },
      },
      fontFamily: {
        scriptEn: ["var(--font-script-en)", "cursive"],
        scriptMr: ["var(--font-script-mr)", "sans-serif"],
        serifEn: ["var(--font-serif-en)", "Georgia", "serif"],
        serifMr: ["var(--font-serif-mr)", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
