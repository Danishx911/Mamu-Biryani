/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair:   ["Playfair Display", "Georgia", "serif"],
        montserrat: ["Montserrat", "sans-serif"],
        poppins:    ["Poppins", "sans-serif"],
      },
      colors: {
        gold: {
          300: "#e8c97a",
          400: "#d4aa60",
          500: "#b8862a",
          600: "#9a6e1a",
        },
        ebony: {
          950: "#080604",
          900: "#0d0b09",
          800: "#130e0a",
        },
      },
      animation: {
        "img-float": "imgFloat 12s ease-in-out infinite",
        "spice-1":   "spiceFloat1 9s ease-in-out infinite",
        "spice-2":   "spiceFloat2 11s ease-in-out infinite",
        "spice-3":   "spiceFloat3 8s ease-in-out infinite",
        "spice-4":   "spiceFloat4 13s ease-in-out infinite",
      },
      keyframes: {
        imgFloat: {
          "0%,100%": { transform: "scale(1.08) translateY(0px)" },
          "50%":     { transform: "scale(1.10) translateY(-12px)" },
        },
        spiceFloat1: {
          "0%,100%": { opacity: "0", transform: "translateY(0px) rotate(0deg) scale(1)" },
          "10%":     { opacity: "1" },
          "50%":     { opacity: "0.85", transform: "translateY(-22px) rotate(12deg) scale(1.04)" },
          "90%":     { opacity: "1" },
        },
        spiceFloat2: {
          "0%,100%": { opacity: "0", transform: "translateY(0px) rotate(0deg) scale(1)" },
          "10%":     { opacity: "0.7" },
          "50%":     { opacity: "0.55", transform: "translateY(-30px) rotate(-8deg) scale(1.06)" },
          "90%":     { opacity: "0.7" },
        },
        spiceFloat3: {
          "0%,100%": { opacity: "0", transform: "translateY(0px) rotate(0deg) scale(1)" },
          "10%":     { opacity: "0.55" },
          "50%":     { opacity: "0.4", transform: "translateY(-18px) rotate(20deg) scale(0.96)" },
          "90%":     { opacity: "0.55" },
        },
        spiceFloat4: {
          "0%,100%": { opacity: "0", transform: "translateY(0px) rotate(0deg) scale(1)" },
          "10%":     { opacity: "0.65" },
          "50%":     { opacity: "0.5", transform: "translateY(-26px) rotate(-15deg) scale(1.03)" },
          "90%":     { opacity: "0.65" },
        },
      },
    },
  },
  plugins: [],
};
