/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#070707",
        carbon: "#111111",
        ember: "#ff5a1f",
        neon: "#ff2d20",
        roseglow: "#ff8a65",
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        display: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.06), 0 20px 60px rgba(255, 74, 31, 0.2)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top, rgba(255,90,31,0.28), transparent 40%), radial-gradient(circle at bottom right, rgba(255,45,32,0.25), transparent 35%)",
      },
    },
  },
  plugins: [],
};
