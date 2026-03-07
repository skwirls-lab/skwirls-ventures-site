import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bark: "#0F2A1F", // Deep Forest Green
        moss: "#2E4A3F", // Moss Green
        barkBrown: "#3A2C22", // Bark Brown
        ember: "#D4A73C", // First Oak Gold
        amber: "#E7C768", // Sunlit Amber
        songBlue: "#3FA9F5", // Song Blue
        azureFlame: "#1E6BFF", // Azure Flame
        parchment: "#E6E1D3", // Ancient Parchment
        stone: "#4B4F52", // Stone Gray
        ink: "#1f1c1a" // Dark text over parchment
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "serif"]
      },
      boxShadow: {
        lore: "0 0 0 1px rgba(31,28,26,0.08), 0 8px 40px rgba(0,0,0,0.25)"
      },
      backgroundImage: {}
    }
  },
  plugins: [typography]
} satisfies Config;
