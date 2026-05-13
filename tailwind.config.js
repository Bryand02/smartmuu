/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#fff6df",
        meadow: "#2f7d32",
        leaf: "#5fa642",
        moss: "#1f4f2d",
        sun: "#f4c542",
        soil: "#8b5e34",
        clay: "#c7783d",
        fog: "#f7f0df",
      },
      boxShadow: {
        soft: "0 18px 60px rgba(31, 79, 45, 0.14)",
        glow: "0 0 0 1px rgba(244, 197, 66, 0.22), 0 24px 80px rgba(47, 125, 50, 0.18)",
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
