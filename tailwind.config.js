/** @type {import('tailwindcss').Config} */
const plugin = require("tailwindcss/plugin");

module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        borderColor: "#E5E7EB",
        // borderColor: "#EAECF0",
        textColor: "#7C7C7C",
        headingColor: "#10213C",
        subheadingColor: "#344054",
        bgGray: "#6B7280",
        bgRed: "#22AD01",
        bgBlue: "#054CCE",
        bgFocusBlue: "#235DBF",
        textBlue: "#054CCE",
        sidePanelBg: "#F9F9F9",
        h1: "#235CBF",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      keyframes: {
        "ping-staggered": {
          "0%, 75%, 100%": { transform: "scale(1)", opacity: "0" },
          "50%": { transform: "scale(1.5)", opacity: "1" },
        },
        loading: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "ping-staggered":
          "ping-staggered 1.5s cubic-bezier(0, 0, 0.2, 1) infinite",
        loading: "loading 1.5s ease-in-out infinite",
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities }) {
      addUtilities({
        ".filter-blue-tint": {
          filter:
            "brightness(0) saturate(100%) invert(22%) sepia(85%) saturate(1627%) hue-rotate(200deg) brightness(95%) contrast(105%)",
        },
      });
    }),
  ],
};
