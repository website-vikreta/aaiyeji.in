/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blush: "#EBCBC6",
        ivory: "#F7EEE5",
        sage: "#A5B49A",
        forest: "#435A46",
        gold: "#B99A65",
        dustyRose: "#D99C9C",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        display: ['"Bodoni Moda"', '"Cormorant Garamond"', "serif"],
        script: ['"Pinyon Script"', "cursive"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
