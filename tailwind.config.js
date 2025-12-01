/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#030014",
        "dark-100": "#0f0d23",
        "light-100": "#cecefb",
      },
    },
  },
  plugins: [],
};
