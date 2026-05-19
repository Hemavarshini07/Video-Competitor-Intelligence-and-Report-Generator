/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enables class-based dark mode
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0b132b',       // Deep Space Navy
          card: '#1c2541',     // Slate Card Blue
          border: '#3a506b',   // Border Muted Blue
          cyber: '#00b4d8',    // Cyber Neon Blue
          amber: '#ffbf00',    // Warm Amber/Gold
          success: '#10b981',  // Emerald Green
          danger: '#ef4444',   // Crimson Red
          text: '#f0f2f5',     // Off White text
          muted: '#8c96aa',    // Cool Muted Gray
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 180, 216, 0.05)',
        'glass-hover': '0 8px 32px 0 rgba(0, 180, 216, 0.15)',
        'amber-glow': '0 0 20px rgba(255, 191, 0, 0.2)',
        'cyber-glow': '0 0 20px rgba(0, 180, 216, 0.2)',
      }
    },
  },
  plugins: [],
}
