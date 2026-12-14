/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        garden: {
          powder: "#D9E7EF",
          blush: "#F3DDE0",
          lavender: "#E9DCEB",
          buttercream: "#F5EEDC",
          sage: "#DCE5D6",
          ivory: "#F8F5EF",
          dusty: "#C9B5A9",
          mist: "#B7C7C9",
          olive: "#929E87",
          charcoal: "#625B59",
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        headline: ['"Bodoni Moda"', '"Cormorant Garamond"', "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        script: ['"Allura"', "cursive"],
      },
    },
  },
  plugins: [],
};
