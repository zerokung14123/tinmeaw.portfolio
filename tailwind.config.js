/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        film: "#1A1817",
        charcoal: "#24201E",
        sepia: "#D4AF37",
        paper: "#F4EFE6",
        smoke: "#B9B0A4",
        danger: "#C84B45"
      },
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 60px rgba(212, 175, 55, 0.16)"
      },
      backgroundImage: {
        "film-grain":
          "radial-gradient(circle at 20% 20%, rgba(212,175,55,0.12), transparent 28%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.08), transparent 24%)"
      }
    }
  },
  plugins: []
};
