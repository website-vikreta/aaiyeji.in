/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        coral: '#FF786F',
        peach: '#FFAE91',
        magenta: '#E8498D',
        lanternOrange: '#FF7A18',
        lanternGold: '#FFC04D',
        turquoise: '#19B7C5',
        deepOcean: '#087BA7',
        ivory: '#FFF4E9',
        ink: '#311B1E',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', '"Lato"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
