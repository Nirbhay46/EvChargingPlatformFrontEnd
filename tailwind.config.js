/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink:   { 950: '#0a0d12', 900: '#0e131a', 800: '#141a23', 700: '#1c2430' },
        volt:  { 400: '#7df9ff', 500: '#22d3ee', 600: '#0891b2' }, // teal/electric
        lime:  { 400: '#a3e635', 500: '#84cc16' }
      },
      fontFamily: { display: ['"JetBrains Mono"', 'monospace'], sans: ['Inter', 'sans-serif'] }
    }
  },
  plugins: []
}
