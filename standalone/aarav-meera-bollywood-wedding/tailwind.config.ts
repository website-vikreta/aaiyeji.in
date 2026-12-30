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
        burgundy: {
          DEFAULT: "#3B101C",
          dark: "#240810",
        },
        cinema: "#130D10",
        velvet: "#751D2B",
        gold: {
          DEFAULT: "#C5A46D",
          bright: "#DEC08B",
          deep: "#8E6F3C",
        },
        champagne: "#E8D7B8",
        ivory: "#F7F0E6",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        condensed: ["var(--font-oswald)", "Impact", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      keyframes: {
        spotlightLeft: {
          "0%, 100%": { transform: "rotate(-14deg) scale(1)", opacity: "0.26" },
          "50%": { transform: "rotate(-4deg) scale(1.06)", opacity: "0.42" },
        },
        spotlightRight: {
          "0%, 100%": { transform: "rotate(14deg) scale(1)", opacity: "0.24" },
          "50%": { transform: "rotate(4deg) scale(1.06)", opacity: "0.38" },
        },
        projectorFlicker: {
          "0%, 100%": { opacity: "0.94" },
          "22%": { opacity: "0.85" },
          "47%": { opacity: "0.98" },
          "73%": { opacity: "0.89" },
        },
      },
      animation: {
        "spot-left": "spotlightLeft 9s ease-in-out infinite",
        "spot-right": "spotlightRight 10.5s ease-in-out infinite",
        "projector-flicker": "projectorFlicker 0.35s steps(2, end) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
