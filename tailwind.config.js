/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111111',
        snap: '#F7CA05',
        cream: '#F7F5F0',
        sand: '#E8DDCC',
      },
      fontFamily: {
        sans: ['Montserrat', 'Arial', 'sans-serif'],
        editorial: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: { soft: '0 12px 34px rgba(17,17,17,.08)' },
    },
  },
  plugins: [],
}
