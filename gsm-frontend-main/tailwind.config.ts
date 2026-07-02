import type { Config } from 'tailwindcss';
const { fontFamily } = require('tailwindcss/defaultTheme');
import forms from '@tailwindcss/forms';

const config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: '',
  theme: {
    extend: {
      colors: {
        background: '#198754',
        primary: {
          DEFAULT: 'white',
          foreground: '#6c757d',
        },
        secondary: {
          DEFAULT: '#868686',
          foreground: '#ffc107',
        },
        orange: '#D1A545',
        borderColor: '#262626',
      },
      fontFamily: {
        display: ['var(--font-inter)', ...fontFamily.sans],
        wix: ['var(--font-wix)', ...fontFamily.sans],
      },
      screens: {
        xs: { min: '300px', max: '540px' },
        xs1: { min: '300px', max: '420px' },
      },
    },
  },
  plugins: [forms],
} satisfies Config;

export default config;
