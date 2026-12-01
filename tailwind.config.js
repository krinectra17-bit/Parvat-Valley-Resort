/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '420px',
      },
      colors: {
        // Nature Nest Retreat Brand Palette
        'forest-green': '#183B2E',    // Deep Forest Green
        'forest-dark': '#102A22',     // Dark Pine
        'pine': '#102A22',            // Dark Pine alias
        'warm-ivory': '#F8F6F0',      // Warm Ivory
        'sand-beige': '#E9E0D1',      // Natural Sand
        'natural-sand': '#E9E0D1',    // Natural Sand alias
        'sage': '#A7B49B',            // Muted Sage
        'muted-sage': '#A7B49B',      // Muted Sage alias
        'muted-gold': '#B99A62',      // Champagne Gold
        'champagne-gold': '#B99A62',  // Champagne Gold alias
        'gold-light': '#D4BA88',      // Soft Accent Gold
        'dark-charcoal': '#252923',   // Refined Charcoal text
        'cream-light': '#FCFBF8',
        'emerald-accent': '#23533B',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(16, 42, 34, 0.08)',
        'luxury-hover': '0 25px 50px -12px rgba(16, 42, 34, 0.16)',
        'elevated': '0 10px 30px -10px rgba(24, 59, 46, 0.12)',
      }
    },
  },
  plugins: [],
}
