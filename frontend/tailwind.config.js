/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "#1d4ed8",
        secondary: "#1e40af",
        accent: "#3b82f6",
        darkbg: "#0f172a",
        lightbg: "#f8fafc",
      },
    },
  },
  plugins: [],
}
