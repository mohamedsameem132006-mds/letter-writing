/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0f172a', // Deep Navy / Dark Blue
          light: '#1e293b',
        },
        accent: {
          DEFAULT: '#4f46e5', // Professional Blue/Purple
          hover: '#4338ca',
        }
      }
    },
  },
  plugins: [],
}
