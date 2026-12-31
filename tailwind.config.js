/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FCFBF8',
          100: '#F8F7F2',
          200: '#F1ECE8',
          300: '#E3DDD6',
        },
        navy: {
          900: '#1D2745',
          800: '#26335A',
          700: '#39466E',
          600: '#4A5268',
        },
        gold: {
          500: '#B08D32',
          600: '#9A7824',
          700: '#7E611B',
          100: '#F3ECE0',
        },
        mauve: {
          200: '#E8DCE0',
          400: '#C3A299',
          500: '#B88E96',
          700: '#805760',
        },
        copper: {
          500: '#C28B6B',
          700: '#916044',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(29, 39, 69, 0.08)',
        card: '0 14px 40px -18px rgba(29, 39, 69, 0.12)',
        float: '0 12px 28px -8px rgba(29, 39, 69, 0.22)',
      },
      borderRadius: {
        arch: '999px 999px 18px 18px',
      },
    },
  },
  plugins: [],
};
