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
        ivory: "#f7f2e9",
        pearl: "#fbfaf6",
        graphite: "#191817",
        graphiteMuted: "#32302d",
        silver: "#c8c5bd",
        sage: "#8c9d8d",
        emerald: "#365f50",
        champagne: "#c7ab77",
        mist: "#aeb9bd",
        skin: "#dfbba8",
        clay: "#aa7d65"
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "Inter",
          "Satoshi",
          "system-ui",
          "sans-serif"
        ],
        display: [
          "var(--font-display)",
          "Instrument Serif",
          "Georgia",
          "serif"
        ]
      },
      boxShadow: {
        premium: "0 24px 80px rgba(25, 24, 23, 0.12)",
        glass: "0 18px 60px rgba(25, 24, 23, 0.1)"
      },
      opacity: {
        2: "0.02",
        7: "0.07",
        8: "0.08",
        12: "0.12",
        14: "0.14",
        15: "0.15",
        16: "0.16",
        18: "0.18",
        35: "0.35",
        36: "0.36",
        38: "0.38",
        42: "0.42",
        44: "0.44",
        45: "0.45",
        48: "0.48",
        52: "0.52",
        55: "0.55",
        56: "0.56",
        58: "0.58",
        62: "0.62",
        64: "0.64",
        65: "0.65",
        66: "0.66",
        68: "0.68",
        72: "0.72",
        78: "0.78",
        82: "0.82",
        92: "0.92",
        96: "0.96"
      },
      backgroundImage: {
        "cinematic-light":
          "linear-gradient(135deg, rgba(251,250,246,0.96), rgba(247,242,233,0.84) 44%, rgba(222,187,168,0.36)), linear-gradient(75deg, rgba(140,157,141,0.16), transparent 58%)",
        "cinematic-dark":
          "linear-gradient(135deg, #11100f, #1c1b1a 45%, #262927), linear-gradient(80deg, rgba(86,126,110,0.22), transparent 58%)"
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
        pulseLine: {
          "0%, 100%": { opacity: "0.35", transform: "scaleX(0.72)" },
          "50%": { opacity: "1", transform: "scaleX(1)" }
        },
        ambientDrift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "35%": { transform: "translate3d(1.5%, -1%, 0) scale(1.02)" },
          "70%": { transform: "translate3d(-1%, 1.25%, 0) scale(1.01)" }
        },
        borderTrace: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" }
        },
        softReveal: {
          "0%": { opacity: "0", transform: "translateY(14px)", filter: "blur(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)", filter: "blur(0)" }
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
        "pulse-line": "pulseLine 4s ease-in-out infinite",
        "ambient-drift": "ambientDrift 18s ease-in-out infinite",
        "border-trace": "borderTrace 5.5s ease-in-out infinite",
        "soft-reveal": "softReveal 0.75s cubic-bezier(0.22, 1, 0.36, 1) both",
        "accordion-down": "accordion-down 0.24s ease-out",
        "accordion-up": "accordion-up 0.24s ease-out"
      }
    }
  },
  plugins: []
};

export default config;
