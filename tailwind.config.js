/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#BF360C',
          'orange-dark': '#8E2E00',
          green: '#1B5E20',
          'green-dark': '#0B3D10',
          cream: '#FFFFFBF0',
        },
      },
      fontFamily: {
        cairo: ['"Cairo"', 'sans-serif'],
        arabic: ['"Cairo"', '"Arial"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
