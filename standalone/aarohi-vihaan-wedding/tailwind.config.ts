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
        navy: '#0B1437',
        indigo: '#1B2A6B',
        silver: '#C9D1E6',
        champagne: '#E3C98B',
        moonglow: '#F4F1E8',
      },
      fontFamily: {
        en: ['var(--font-cormorant)', 'Georgia', 'serif'],
        hi: ['var(--font-tiro-hindi)', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
