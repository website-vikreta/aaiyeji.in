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
        navy: {
          deep: "#050912",
          DEFAULT: "#080E1C",
          royal: "#14233E",
          mist: "#1D3156",
        },
        champagne: {
          DEFAULT: "#D6B878",
          bright: "#E9D39F",
          dim: "#9F844E",
        },
        ivory: {
          DEFAULT: "#F1E9D8",
          muted: "#C8BDA6",
          dim: "#8F8574",
        },
        bronze: {
          DEFAULT: "#8C7046",
          deep: "#5C4728",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        display: ["var(--font-cinzel)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      keyframes: {
        lanternSway: {
          "0%, 100%": { transform: "rotate(-1.2deg)" },
          "50%": { transform: "rotate(1.2deg)" },
        },
        lanternGlow: {
          "0%, 100%": { opacity: "0.45", transform: "scale(0.95)" },
          "50%": { opacity: "0.85", transform: "scale(1.08)" },
        },
        starTwinkle: {
          "0%, 100%": { opacity: "0.55", transform: "scale(0.92)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        hazeDrift: {
          "0%, 100%": { transform: "translate3d(-2%, 0, 0)" },
          "50%": { transform: "translate3d(2%, 0, 0)" },
        },
      },
      animation: {
        "lantern-sway": "lanternSway 6.8s ease-in-out infinite",
        "lantern-glow": "lanternGlow 4.2s ease-in-out infinite",
        "star-twinkle": "starTwinkle 3.8s ease-in-out infinite",
        "haze-drift": "hazeDrift 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
