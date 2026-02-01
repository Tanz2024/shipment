/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        cactus: {
          DEFAULT: "#0E4A52",
          dark: "#0B3B41",
          tint: "#E6F2F2"
        },
        action: {
          DEFAULT: "#1D4ED8",
          dark: "#1E40AF"
        },
        forest: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#1E293B",
          800: "#0F172A",
          900: "#0B1C2D"
        },
        moss: "#FACC15",
        clay: "#F8FAFC",
        steel: "#0F172A",
        status: {
          delivered: "#DCFCE7",
          deliveredText: "#166534",
          inTransit: "#DBEAFE",
          inTransitText: "#1D4ED8",
          delayed: "#FEF3C7",
          delayedText: "#92400E",
          failed: "#FEE2E2",
          failedText: "#991B1B"
        }
      },
      fontFamily: {
        heading: ["var(--font-inter)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        brand: ["var(--font-manrope)", "sans-serif"]
      },
      boxShadow: {
        lift: "0 12px 24px -16px rgba(15, 23, 42, 0.35)",
        soft: "0 20px 40px rgba(2, 6, 23, 0.08)"
      }
    }
  },
  plugins: []
};
