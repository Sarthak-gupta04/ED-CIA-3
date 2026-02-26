/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#05152E',
          900: '#0A2348',
          800: '#12366A',
        },
        trust: {
          600: '#10B981',
          700: '#059669',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(10, 35, 72, 0.12)',
      },
    },
  },
  plugins: [],
}
