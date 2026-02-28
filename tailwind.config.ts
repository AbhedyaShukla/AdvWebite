import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f0f3f9",
          100: "#d9e0f0",
          200: "#b3c1e0",
          300: "#8da2d1",
          400: "#6783c1",
          500: "#4164b2",
          600: "#34508e",
          700: "#273c6b",
          800: "#1a2847",
          900: "#0d1424",
        },
        charcoal: {
          50: "#f5f5f5",
          100: "#e0e0e0",
          200: "#bdbdbd",
          300: "#9e9e9e",
          400: "#757575",
          500: "#616161",
          600: "#424242",
          700: "#333333",
          800: "#212121",
          900: "#121212",
        },
        beige: {
          50: "#fefcf8",
          100: "#fdf8ed",
          200: "#faf0d6",
          300: "#f5e4b8",
          400: "#edd59a",
          500: "#e5c67c",
          600: "#d4a84a",
          700: "#b08a35",
          800: "#8a6c29",
          900: "#654e1e",
        },
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", '"Times New Roman"', "Times", "serif"],
        sans: [
          '"Inter"',
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
