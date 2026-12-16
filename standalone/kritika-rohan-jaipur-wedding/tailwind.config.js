/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        deepRose: '#A92F50',
        dustyPink: '#D98291',
        peach: '#F4B89A',
        ivory: '#F5EBD8',
        antiqueGold: '#C49A55',
        sage: '#A4AD82',
        forest: '#355C45',
        turquoise: '#83B9AE',
        terracotta: '#D98264',
        ink: '#3A1D24',
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
