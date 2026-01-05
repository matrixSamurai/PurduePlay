/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        purdue: {
          gold: '#CFB991',
          'old-gold': '#8E6F3E',
          rush: '#DAAA00',
          field: '#DDB945',
          dust: '#EBD99F',
          steel: '#555960',
          'cool-gray': '#6F727B',
          'railway-gray': '#9D9795',
          steam: '#C4BFC0',
          black: '#000000',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}

