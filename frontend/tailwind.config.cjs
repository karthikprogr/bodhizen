/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#4f46e5',
        secondary: '#0ea5e9',
        background: '#020617',
        surface: '#020617',
      }
    }
  },
  plugins: []
};
