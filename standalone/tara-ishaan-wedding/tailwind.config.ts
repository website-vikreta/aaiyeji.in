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
        cream: "#F5EBDD",
        terracotta: {
          DEFAULT: "#BD6048",
          deep: "#974631",
        },
        cobalt: {
          DEFAULT: "#304FAD",
          deep: "#20377C",
        },
        butter: "#EBCB79",
        rose: {
          dusty: "#D69B9A",
        },
        forest: "#455A43",
        ink: {
          DEFAULT: "#231E1A",
          muted: "#5A4F44",
          soft: "#7C6E60",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-caveat)", "cursive"],
      },
      boxShadow: {
        cutout: "0 18px 28px -12px rgba(35, 30, 26, 0.24)",
        sheet: "0 28px 70px -24px rgba(35, 30, 26, 0.22)",
        sticker: "0 10px 22px -8px rgba(35, 30, 26, 0.26)",
      },
      keyframes: {
        bobGentle: {
          "0%, 100%": { transform: "translateY(0px) rotate(-1.5deg)" },
          "50%": { transform: "translateY(-10px) rotate(1.5deg)" },
        },
        sunTurn: {
          "0%, 100%": { transform: "rotate(-4deg) scale(1)" },
          "50%": { transform: "rotate(4deg) scale(1.03)" },
        },
        glideBird: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(-3deg)" },
          "50%": { transform: "translate3d(14px, -10px, 0) rotate(2deg)" },
        },
        fanBreath: {
          "0%, 100%": { transform: "scaleX(0.98) scaleY(1)" },
          "50%": { transform: "scaleX(1.03) scaleY(1.015)" },
        },
        swingBell: {
          "0%, 100%": { transform: "rotate(-3.5deg)" },
          "50%": { transform: "rotate(3.5deg)" },
        },
      },
      animation: {
        "bob-gentle": "bobGentle 7.2s ease-in-out infinite",
        "sun-turn": "sunTurn 10s ease-in-out infinite",
        "glide-bird": "glideBird 8.5s ease-in-out infinite",
        "fan-breath": "fanBreath 6.5s ease-in-out infinite",
        "swing-bell": "swingBell 5.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
