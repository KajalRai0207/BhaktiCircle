/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Source Sans 3"', "system-ui", "sans-serif"],
        display: ['"Playfair Display"', "Georgia", "serif"],
      },
      colors: {
        brand: {
          DEFAULT: "#7c6cff",
          dark: "#5b4dff",
          muted: "#a79dff",
        },
      },
    },
  },
  plugins: [],
};
