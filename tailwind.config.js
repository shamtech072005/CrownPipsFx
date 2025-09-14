/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0D0D0D', // A deep, rich obsidian black for a powerful and serious background
        'brand-dark-secondary': '#1A1A1A', // A dark charcoal for subtle contrast and UI elements
        'brand-light': '#FBFBFB', // A clean, bright off-white for maximum contrast and clarity
        'brand-primary': '#DC2626', // A strong, confident crimson red for primary actions and highlights
        'brand-accent': '#F87171', // A lighter, more vibrant red for hover effects and secondary accents
        'brand-secondary': '#B3B3B3', // A neutral, light gray for clear and readable secondary text
      }
    },
  },
  plugins: [],
}