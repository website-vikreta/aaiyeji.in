import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        maroon: '#5A0F1E',
        deepmaroon: '#3A0A14',
        templegold: '#D4A537',
        bananagreen: '#2F6B3A',
        jasmine: '#FFF8E7',
      },
      fontFamily: {
        en: ['var(--font-cormorant)', 'Georgia', 'serif'],
        ta: ['var(--font-tiro-tamil)', 'serif'],
        sans: ['var(--font-mukta)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
