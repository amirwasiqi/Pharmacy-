/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1614",
        surface: "#101B17",
        surface2: "#0F1A16",
        line: "#213229",
        lineSoft: "#2C3B35",
        dash: "#3A4A44",
        sage: "#8FAE8B",
        amber: "#D9A65C",
        slate: "#6E8FA8",
        ivory: "#EDEFEA",
        muted: "#9AA79E",
        faint: "#6B7A72",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
