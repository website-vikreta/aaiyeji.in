import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        rani: '#D81B60',
        magenta: '#A0125C',
        emerald: '#0F5C4A',
        marigold: '#F28C28',
        haldi: '#F6C945',
        cream: '#FFF6E3',
        blush: '#FCE4EC',
        maroon: '#4A1030',
        gold: '#C9A227',
      },
      fontFamily: {
        heading: ['var(--font-cormorant)', 'Georgia', 'serif'],
        script: ['var(--font-pinyon)', 'cursive'],
        sans: ['var(--font-jost)', 'system-ui', 'sans-serif'],
        gurmukhi: ['var(--font-gurmukhi)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
