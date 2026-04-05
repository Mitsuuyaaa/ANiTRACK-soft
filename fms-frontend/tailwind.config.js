/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        green: {
          50:  '#f4faf4',
          100: '#e8f5e8',
          200: '#c8e6c8',
          300: '#a3d9a3',
          400: '#7dc47d',
          500: '#5fa85f',
          600: '#4e8c4e',
          700: '#3d6b3d',
          800: '#2d4a2d',
          900: '#1a2e1a',
        },
        earth: {
          100: '#f5e6d8',
          300: '#d4956a',
          500: '#a0622a',
          700: '#6b3a2a',
        },
        cream: '#faf8f3',
      },
    },
  },
  plugins: [],
}