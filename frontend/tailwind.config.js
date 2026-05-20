/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#002D56", // Midnight Navy Blue
        secondary: "#00AEEF", // Sky Blue
        accent: "#F39200", // Cricket Australia Orange
        background: "#FFFFFF", // Pure White
        card: "#F8F9FA", // Light Grey Card
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}