/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          light: '#FAF6EE', // warm antique off-white paper
          DEFAULT: '#F4F1EA',
          dark: '#E6DFD3', // aged parchment yellow / highlight
        },
        ink: {
          DEFAULT: '#1C1A17', // typewriter ink / charcoal
          light: '#3A3835',
        },
        stamp: {
          red: '#C94A29', // kitchen stamp red
          green: '#2F5738', // kitchen board green / retro green
        }
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        elite: ['"Special Elite"', 'cursive'],
        mono: ['"Courier Prime"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
