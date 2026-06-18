/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        azulFinex: "#89a8c6", // Cor do seu logo
        verdeFinex: "#a5d064", // Cor do seu logo
      },
    },
  },
  plugins: [],
};
