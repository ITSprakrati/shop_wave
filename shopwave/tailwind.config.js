/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#fdf6ee',
          100: '#faebd6',
          200: '#f5d4a8',
          300: '#eeb870',
          400: '#e69a44',
          500: '#df7f27',
          600: '#d0651c',
          700: '#ac4e19',
          800: '#893f1b',
          900: '#6f3419',
        },
      },
    },
  },
  plugins: [],
};

