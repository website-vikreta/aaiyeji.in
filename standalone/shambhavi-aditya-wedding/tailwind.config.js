/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#100C0B",
        burgundy: "#481016",
        crimson: "#8E1824",
        amber: "#A75A27",
        gold: "#B69A68",
        champagne: "#E6D4B9",
        ivory: "#F0E7DB",
        "muted-brown": "#51382D",
      },
      fontFamily: {
        display: ['"Bodoni Moda"', '"Cormorant Garamond"', "Georgia", "serif"],
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Manrope"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
