/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#050706",
        text: "#f4f7f5",
        muted: "#b7c2bc",
        accent: "#34d399",
        border: "#24322b",
        input: "#44584d",
        card: "#141a17",
        picture: "#1d2a23",
        photo: "#10251b",
      },
      fontFamily: {
        sans: ["Lato", "sans-serif"],
      },
    },
  },
  plugins: [],
};
