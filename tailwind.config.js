/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // === "The Lampung Verandah" — tropical modernist retreat ===
        // Ground: shadow under a canopy (deep forest charcoal-green).
        canopy: {
          DEFAULT: "#13211B", // deepest shade, page ground
          800: "#1B2E25",
          700: "#243C31",
          600: "#30503F",
        },
        // Paper: warm limewash / sand (interior light).
        limewash: "#EFE9DD", // warm paper
        sand: "#E2D8C4", // supporting warm surface
        // Living accent: terracotta (warm, natural, earthy).
        // Perkiraan warna d'Viella — belum kode cat resmi.
        sage: {
          DEFAULT: "#C8753D", // primary accent — terracotta
          dark: "#B85C2B", // burnt orange
          light: "#E69A5B", // soft orange
        },
        // Hairline only, never a field: aged brass.
        brass: "#B07A3A",
        // Warm interior glow for inverted/warm sections.
        clay: "#E69A5B",
        // Text roles on dark ground.
        bone: "#F3EEE3", // primary text on dark
        ash: "#B6B09E", // secondary text on dark (tinted, not gray)
        // Text roles on paper.
        ink: "#1A251E", // primary text on paper
        olivegray: "#5E6555", // secondary text on paper (tinted)
      },
      fontFamily: {
        display: ["Spectral", "Georgia", "serif"],
        body: ["Figtree", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Display scale; cap at 6rem per craft floor (then responsive clamps).
        "display-sm": ["2.5rem", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display": ["clamp(2.75rem, 6vw, 5rem)", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
        "display-lg": ["clamp(3.25rem, 9vw, 6rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
      },
      letterSpacing: {
        caps: "0.18em",
      },
      maxWidth: {
        measure: "68ch",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        reveal: {
          "0%": { opacity: "0", clipPath: "inset(0 0 100% 0)" },
          "100%": { opacity: "1", clipPath: "inset(0 0 0 0)" },
        },
      },
      animation: {
        rise: "rise 0.9s cubic-bezier(0.16, 1, 0.3, 1) both",
        reveal: "reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};
