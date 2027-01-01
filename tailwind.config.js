/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Century Gothic"',
          "CenturyGothic",
          "AppleGothic",
          "var(--font-jost)",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
