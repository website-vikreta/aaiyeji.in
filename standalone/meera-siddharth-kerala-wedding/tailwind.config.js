/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        kerala: {
          ivory: "#F8F5EF",
          blush: "#E8CDD0",
          mist: "#C8D9E3",
          lavender: "#D5C9DE",
          sage: "#AAB9A5",
          champagne: "#D9C4A1",
          backwater: "#526C62",
          sand: "#E8DDCE",
          ink: "#2B332E",
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        script: ['"Great Vibes"', "cursive"],
        sans: ['"Manrope"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
