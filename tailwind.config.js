/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{html,js,ts,jsx,tsx}",
  ],
 theme: {
    extend: {
      fontFamily: {
        // Menus, Body & Prices kosam
        sans: ['"Montserrat"', 'sans-serif'],
        // Royal Headings kosam ('Cinzel' leda 'Playfair Display' vadandi)
        serif: ['"Cinzel"', '"Playfair Display"', 'serif'],
      },
    },
  },
  plugins: [],
}


