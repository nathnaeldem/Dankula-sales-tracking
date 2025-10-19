const { COLORS } = require('./constants/colors');
const { FONT_SIZES } = require('./constants/typography');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: COLORS,
      fontSize: FONT_SIZES,
    },
  },
  plugins: [],
}
