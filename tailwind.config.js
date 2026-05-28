/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ridership: {
          1: '#b7d3f0',
          2: '#5ba8e5',
          3: '#f5c842',
          4: '#f07e24',
          5: '#d63c2d',
        },
      },
    },
  },
  plugins: [],
}
