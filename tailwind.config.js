/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#fdf6f2",
          100: "#faeae1",
          200: "#f3d5c4",
          300: "#e8b89e",
          400: "#d99b78",
          500: "#c17f57",
          600: "#a8663f",
        },
        ink: "#2b2420",
        copper: "#b97a4e",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        script: ["'Playfair Display'", "serif"],
        sans: ["'Jost'", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -14px, 0)" },
        },
        drift: {
          "0%": { transform: "translate3d(0, -10%, 0) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translate3d(-6%, 110%, 0) rotate(45deg)", opacity: "0" },
        },
        glow: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.65" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        glow: "glow 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
