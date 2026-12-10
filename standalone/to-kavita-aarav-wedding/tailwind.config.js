/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        wine: '#3B101C',
        burgundy: '#641C2C',
        gold: '#A47A4C',
        parchment: '#D6C2A0',
        ivory: '#E9DCC5',
        olive: '#41432B',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        editorial: ['"Cinzel"', 'Georgia', 'serif'],
        script: ['"Alex Brush"', 'cursive'],
        body: ['"Lora"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
