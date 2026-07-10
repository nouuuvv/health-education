/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'wellness-navy': '#0F172A',
        'wellness-green': '#10B981',
        'wellness-cyan': '#06B6D4',
        'wellness-light': '#F8FAFC'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
