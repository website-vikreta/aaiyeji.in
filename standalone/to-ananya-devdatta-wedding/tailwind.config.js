/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        peshwa: {
          forest: "#102D25",
          plum: "#24162D",
          gold: "#C5A36A",
          parchment: "#F1E8D9",
          rose: "#C9A3A7",
          sage: "#78917A",
          emerald: "#3C5147",
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Manrope"', "system-ui", "sans-serif"],
        devanagari: ['"Noto Serif Devanagari"', "serif"],
      },
    },
  },
  plugins: [],
};
