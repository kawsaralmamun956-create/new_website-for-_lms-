/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/layouts/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Hind Siliguri"', "sans-serif"],
      },
      colors: {
        brand: {
          blue: "#2F72DC",
          red: "#E14140",
          navy: "#101828",
          deep: "#0B1020",
          card: "#151D30",
          surface: "#1C2740",
          border: "#29354B",
          light: "#E5E7EB",
          muted: "#A1A1AA",
        },
      },
    },
  },
  plugins: [],
};
