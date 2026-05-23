import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/content/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // New Premium Palette
        ivory: "#FAF9F6",
        charcoal: "#1A1A1A",
        gold: "#C9A84C",
        sage: "#8FAF8F",
        
        // Keeping some existing for compatibility or slight variations
        pearl: "#fbfaf6",
        graphite: "#191817",
        silver: "#c8c5bd",
        emerald: "#365f50",
        champagne: "#c7ab77",
        mist: "#aeb9bd",
        skin: "#dfbba8",
        clay: "#aa7d65"
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "sans-serif"
        ],
        display: [
          "Playfair Display",
          "Georgia",
          "serif"
        ]
      },
      boxShadow: {
        premium: "0 24px 80px rgba(26, 26, 26, 0.08)",
        glass: "0 18px 60px rgba(26, 26, 26, 0.05)"
      },
      keyframes: {
        grain: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "20%": { transform: "translate3d(-2%, 1%, 0)" },
          "40%": { transform: "translate3d(2%, -1%, 0)" },
          "60%": { transform: "translate3d(-1%, -2%, 0)" },
          "80%": { transform: "translate3d(1%, 2%, 0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" }
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" }
        }
      },
      animation: {
        grain: "grain 8s steps(6) infinite",
        float: "float 6s ease-in-out infinite",
        "accordion-down": "accordion-down 0.24s ease-out",
        "accordion-up": "accordion-up 0.24s ease-out"
      }
    }
  },
  plugins: []
};

export default config;
