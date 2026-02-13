/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Jost', 'sans-serif'], // Esto reemplaza la fuente por defecto
        serif: ['Playfair Display', 'serif'], // Opcional: para títulos muy elegantes
      },
    },
  },
  plugins: [],
}