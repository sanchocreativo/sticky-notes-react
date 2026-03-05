/** @type {import('tailwindcss').Config} */
// Color values kept in sync with src/theme.ts
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1E1B4B',
          dark:    '#150F3C',
          light:   '#D9D0F8',
          accent:  '#7C3AED',
          hover:   '#4C1D95',
        },
        board: '#F8F7FF',
        note: {
          purple: '#D9D0F8',
          yellow: '#F5EABC',
          pink:   '#FCD6D5',
          green:  '#DFFFDE',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
