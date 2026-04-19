/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./check.html",
    "./categories.html",
    "./categoriesclick.html",
    "./aboutus.html",
    "./productsclick.html",
    "./cart.html",
    "./checkout.html",
    "./Assets/**/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#1bf5d9',
        'secondary': '#8338ec',
        'brand': {
          100: '#f0f9ff',
          900: '#0369a1',
        }
      } 

    },
  },
  plugins: [],
}

