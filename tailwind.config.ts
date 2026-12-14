import type { Config } from 'tailwindcss';

/** Neutral palette comes from CSS variables (globals.css), so `.dark` can flip it in one place. */
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: 'class',
  content: ['./src/components/**/*.{js,ts,jsx,tsx,mdx}', './src/app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        cal: ['var(--font-cal)', 'var(--font-inter)', '-apple-system', 'sans-serif'],
        sans: ['var(--font-inter)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        // `white` is the card surface: white in light mode, near-black in dark mode.
        white: v('white'),
        cal: {
          50: v('cal-50'),
          100: v('cal-100'),
          200: v('cal-200'),
          300: v('cal-300'),
          400: v('cal-400'),
          500: v('cal-500'),
          600: v('cal-600'),
          700: v('cal-700'),
          800: v('cal-800'),
          900: v('cal-900'),
        },
      },
    },
  },
  plugins: [],
};

export default config;
