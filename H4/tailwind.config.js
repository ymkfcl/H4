/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          pink: "#ff00cc",
          blue: "#00ffff",
          purple: "#a020f0",
          green: "#39ff14",
        },
        background: "#18181b",
      },
      fontFamily: {
        cyber: ["Orbitron", "sans-serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
