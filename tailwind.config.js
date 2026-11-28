/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          900: '#09291E',
          800: '#123B2A',
          700: '#1A4D38',
          600: '#235F46'
        },
        cream: {
          50: '#FAF7F2',
          100: '#F7F1E5',
          200: '#E9DCC5',
          300: '#DDD0B7'
        },
        gold: {
          400: '#E5C77A',
          500: '#C7A45B',
          600: '#9E7D3B'
        },
        charcoal: '#25251F'
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Playfair Display', 'Cinzel', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
