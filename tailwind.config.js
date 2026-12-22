/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palet warna sesuai PRD (3.1 Konsep Visual)
        ivory: "#F8F6F1", // latar utama
        "warm-white": "#FFFFFF", // permukaan
        "sand-beige": "#E8DFD1", // bidang pendukung
        champagne: "#B89B72", // aksen
        charcoal: "#292929", // teks utama
        "soft-gray": "#858585", // teks sekunder
      },
      fontFamily: {
        // Heading: Cormorant Garamond, Body: Inter (sesuai PRD)
        heading: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        wider2: "0.15em",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        "fade-in": "fade-in 1s ease-out both",
      },
    },
  },
  plugins: [],
};
