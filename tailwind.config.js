/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "nuke-red":    "#f04a2a",
        "nuke-gold":   "#f5b940",
        "nuke-green":  "#22c97e",
        "nuke-blue":   "#3b9eff",
        "nuke-muted":  "#607090",
        "nuke-muted2": "#8098b8",
        "surface":     "#0d1520",
        "surface2":    "#111d2e",
        "nborder":     "#1e2f45",
      }
    }
  },
  plugins: []
}