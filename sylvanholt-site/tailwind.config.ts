import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bark: "#0b0c10",        // deep background
        parchment: "#f3eee3",   // parchment base
        moss: "#3d6a4b",        // deep green
        ember: "#e6a93a",       // soft gold accent
        ink: "#1f1c1a"          // dark text over parchment
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        lore: "0 0 0 1px rgba(31,28,26,0.08), 0 8px 40px rgba(0,0,0,0.25)"
      },
      backgroundImage: {
        parchment: "url('/textures/parchment.jpg')"
      }
    }
  },
  plugins: []
} satisfies Config;
