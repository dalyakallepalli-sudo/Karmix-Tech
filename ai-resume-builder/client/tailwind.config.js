/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2563EB",
          50: "#EFF4FF",
          100: "#DBE7FE",
          500: "#2563EB",
          600: "#1D4ED8",
          700: "#1E40AF",
        },
        secondary: {
          DEFAULT: "#4F46E5",
          500: "#4F46E5",
          600: "#4338CA",
        },
        surface: "#F8FAFC",
      },
      boxShadow: {
        card: "0 4px 20px -4px rgba(15, 23, 42, 0.08)",
        cardHover: "0 8px 30px -6px rgba(15, 23, 42, 0.14)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
