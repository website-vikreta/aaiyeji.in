/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        royal: {
          ivory: "#F5EFE4",
          pearl: "#FBF8F2",
          gold: "#B89A64",
          softgold: "#D8C49D",
          rose: "#D9B9B3",
          sage: "#A7AE98",
          beige: "#E6D9C8",
          wine: "#563C40",
          ink: "#443A33",
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        script: ['"Great Vibes"', "cursive"],
        sans: ['"Manrope"', "system-ui", "sans-serif"],
        label: ['"DM Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
