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
        ivory: "#FBF6EE",
        parchment: "#F3EADF",
        linen: "#EAE0D0",
        gold: {
          DEFAULT: "#C69B4A",
          light: "#DEC07D",
          deep: "#9A742F",
        },
        marigold: "#E6A92E",
        sage: {
          DEFAULT: "#6B7D56",
          light: "#90A07C",
          deep: "#465438",
        },
        blush: {
          DEFAULT: "#D48A8A",
          soft: "#E8C3C0",
        },
        espresso: {
          DEFAULT: "#2B241E",
          muted: "#5E5247",
          soft: "#8A7B6D",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        display: ["var(--font-cinzel)", "var(--font-cormorant)", "Georgia", "serif"],
        script: ["var(--font-pinyon)", "Georgia", "serif"],
        sans: ["var(--font-lato)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        stationery: "0 24px 60px -24px rgba(43, 36, 30, 0.16), 0 4px 18px -6px rgba(198, 155, 74, 0.14)",
        seal: "0 14px 28px -8px rgba(43, 36, 30, 0.42), inset 0 2px 6px rgba(255, 240, 200, 0.45), inset 0 -4px 8px rgba(110, 74, 20, 0.5)",
        card: "0 16px 40px -18px rgba(43, 36, 30, 0.14)",
      },
      keyframes: {
        swayGentle: {
          "0%, 100%": { transform: "rotate(-0.9deg)" },
          "50%": { transform: "rotate(0.9deg)" },
        },
        swayReverse: {
          "0%, 100%": { transform: "rotate(1.1deg)" },
          "50%": { transform: "rotate(-0.8deg)" },
        },
        lanternPulse: {
          "0%, 100%": { opacity: "0.42", transform: "scale(0.96)" },
          "50%": { opacity: "0.78", transform: "scale(1.06)" },
        },
        flameFlicker: {
          "0%, 100%": { opacity: "0.62", transform: "scaleY(0.95) scaleX(1.02)" },
          "35%": { opacity: "0.88", transform: "scaleY(1.08) scaleX(0.96)" },
          "70%": { opacity: "0.72", transform: "scaleY(1.01) scaleX(1.04)" },
        },
        flutter: {
          "0%, 100%": { transform: "translateY(0px) rotate(-3deg) scaleX(1)" },
          "25%": { transform: "translateY(-8px) rotate(1deg) scaleX(0.84)" },
          "50%": { transform: "translateY(-14px) rotate(3deg) scaleX(1)" },
          "75%": { transform: "translateY(-6px) rotate(-1deg) scaleX(0.86)" },
        },
        floatPetal: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) translateX(6px) rotate(6deg)" },
        },
      },
      animation: {
        "sway-gentle": "swayGentle 7.5s ease-in-out infinite",
        "sway-reverse": "swayReverse 8.8s ease-in-out infinite",
        "lantern-pulse": "lanternPulse 3.6s ease-in-out infinite",
        "flame-flicker": "flameFlicker 2.2s ease-in-out infinite",
        flutter: "flutter 6.4s ease-in-out infinite",
        "float-petal": "floatPetal 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
