/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#8B0D2F',
          'primary-hover': '#6F0A26',
          bg: '#F2F2F2',
          border: '#D1D1D1',
        },
      },
      boxShadow: {
        soft: '0 8px 22px rgba(15, 23, 42, 0.05)',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Sora', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

