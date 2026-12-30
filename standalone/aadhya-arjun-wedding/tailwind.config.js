/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forestPrimary: "#10291F",
        forestSecondary: "#1D4031",
        moss: "#789078",
        sage: "#A9B8A4",
        ivory: "#E9E1D0",
        blush: "#D6B9B5",
        gold: "#C6A66B",
        mist: "#B8C4B2",
        earthy: "#4A3B38",
        cream: "#F4EEE3",
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', "Georgia", "serif"],
        playfair: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        allura: ['"Allura"', "cursive"],
      },
    },
  },
  plugins: [],
};
