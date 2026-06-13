/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f4ff',
          100: '#d9e2ff',
          200: '#bcceff',
          300: '#93b0ff',
          400: '#6488ff',
          500: '#3b5cfa', // Primary FitIQ Blue
          600: '#253df5',
          700: '#1d2ae0',
          800: '#1a23b5',
          900: '#1b238f',
          950: '#111454',
        },
        cyber: {
          50: '#f3fbfd',
          100: '#e1f4fa',
          200: '#c7ebf6',
          300: '#9edcf0',
          400: '#6ec5e6',
          500: '#3fa9d4', // Secondary Cyan
          600: '#328db9',
          700: '#2d7398',
          800: '#2b607e',
          900: '#28516b',
          950: '#173549',
        },
        darkBg: '#090d16',
        darkCard: '#121824',
        darkBorder: '#1f293d',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      },
      boxShadow: {
        'glass-inset': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.15)',
        'neon-blue': '0 0 20px rgba(59, 92, 250, 0.3)',
        'neon-cyan': '0 0 20px rgba(63, 169, 212, 0.3)',
      }
    },
  },
  plugins: [],
}
