import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a'
        },
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#d4a017',
          600: '#b7791f',
          700: '#92400e'
        }
      }
    },
  },
  plugins: [],
};

export default config;
