/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        's6': '500px',
      },
      colors: {
        gold: "#D4AF37",
        blood: "#D72638",
        leaf: "#28A745",
        lilac: "#7A3E9D",
        water: "#3A7DFF",
      },
    },
  },
  plugins: [],
};
