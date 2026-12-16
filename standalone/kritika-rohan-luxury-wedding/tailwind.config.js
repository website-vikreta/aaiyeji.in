/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F8F1E5',
        champagne: '#EFE0CA',
        sandstone: '#EBD4B4',
        vermilion: '#9E2A2B',
        burgundy: '#6E1423',
        gold: '#B8893A',
        leaf: '#436B3C',
        espresso: '#3A1A1E',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
