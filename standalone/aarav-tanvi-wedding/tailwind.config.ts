import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        plum: 'var(--plum)',
        plumDeep: 'var(--plum-deep)',
        magenta: 'var(--magenta)',
        gold: 'var(--gold)',
        cream: 'var(--cream)',
        emerald: 'var(--emerald)',
        lavender: 'var(--lavender)',
      },
      fontFamily: {
        script: ['var(--font-script)', 'cursive'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        marathiHeading: ['var(--font-marathi-heading)', 'serif'],
        marathiBody: ['var(--font-marathi-body)', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
