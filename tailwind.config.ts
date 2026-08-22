import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: "#030712",
          900: "#060B19",
          800: "#0B152B",
          700: "#132347",
        },
        celestial: {
          deep: "#0F0C20",
          indigo: "#1E1B4B",
          purple: "#2E1065",
          gold: "#F59E0B",
          amber: "#D97706",
          glow: "#FDE68A",
          rose: "#F43F5E",
          emerald: "#10B981",
          sky: "#38BDF8",
        },
      },
      fontFamily: {
        cinzel: ["var(--font-cinzel)", "Cinzel", "serif"],
        playfair: ["var(--font-playfair)", "Playfair Display", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-slow": "float 6s ease-in-out infinite",
        "float-delayed": "float 7s ease-in-out 2s infinite",
        "drift": "drift 20s linear infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite alternate",
        "shimmer": "shimmer 2.5s infinite linear",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        drift: {
          "0%": { transform: "translateX(-5%)" },
          "100%": { transform: "translateX(105%)" },
        },
        glowPulse: {
          "0%": { filter: "drop-shadow(0 0 15px rgba(245, 158, 11, 0.3))" },
          "100%": { filter: "drop-shadow(0 0 35px rgba(245, 158, 11, 0.7))" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #FDE68A 0%, #F59E0B 50%, #B45309 100%)",
        "celestial-gradient": "linear-gradient(180deg, #030712 0%, #060B19 40%, #0F0C20 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
