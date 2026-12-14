import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/components/**/*.{js,ts,jsx,tsx,mdx}', './src/app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        cal: ['var(--font-cal)', 'var(--font-inter)', '-apple-system', 'sans-serif'],
        sans: ['var(--font-inter)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        cal: {
          50: '#FAFAFA',
          100: '#F7F7F7',
          200: '#E1E2E3',
          300: '#C0C2C4',
          400: '#858585',
          500: '#575757',
          600: '#424242',
          700: '#343434',
          800: '#242424',
          900: '#101010',
        },
      },
    },
  },
  plugins: [],
};

export default config;
