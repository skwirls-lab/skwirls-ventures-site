/** @type {import("tailwindcss").Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bark: "#121212",
        barkDeep: "#0E0E0E",
        barkSurface: "#1A1A1A",
        barkLine: "#2A2A2A",
        ember: "#E6A93A",
        emberDeep: "#C55228",
        mist: "#4EB1B0",
        mistDeep: "#2B8B8A",
        cream: "#F4F1EA",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        glowEmber: "0 0 0 3px rgba(230,169,58,0.35), 0 0 40px rgba(230,169,58,0.25)",
        glowMist: "0 0 0 3px rgba(78,177,176,0.35), 0 0 40px rgba(78,177,176,0.25)",
      },
      aspectRatio: { "16/9": "16 / 9" }
    },
  },
  plugins: [],
}
