import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rail: {
          DEFAULT: "#234A3A",
          forest: "#142E26",
        },
        rust: {
          DEFAULT: "#A84D38",
          deep: "#7E3524",
        },
        cream: "#F3E9D5",
        aged: "#DCCBAA",
        brass: {
          DEFAULT: "#B18A50",
          bright: "#D2AE72",
          deep: "#866534",
        },
      },
      fontFamily: {
        serif: ["var(--font-libre)", "Georgia", "serif"],
        sign: ["var(--font-barlow)", "Impact", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      keyframes: {
        clockSweep: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        steamRise: {
          "0%": { opacity: "0", transform: "translateY(8px) scale(0.8)" },
          "35%": { opacity: "0.55" },
          "100%": { opacity: "0", transform: "translateY(-48px) scale(1.6)" },
        },
        chugSlow: {
          "0%, 100%": { transform: "translateX(0px)" },
          "50%": { transform: "translateX(3px)" },
        },
      },
      animation: {
        "clock-sweep": "clockSweep 60s linear infinite",
        "steam-rise": "steamRise 4.2s ease-out infinite",
        "chug-slow": "chugSlow 0.9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
