/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // === Identitas visual resmi d'Viella (dari materi promosi) ===
        // Cream latar utama · Coral aksen · Terracotta tombol · Mustard aksen
        // Charcoal teks/logo · Olive pendukung.

        // "canopy" = bidang gelap (dipakai utk footer/section inverse).
        // Dipetakan ke charcoal hangat d'Viella + turunannya.
        canopy: {
          DEFAULT: "#4E4A45", // charcoal — teks/logo, ground gelap
          800: "#423E3A",
          700: "#38352F",
          600: "#2E2B27",
        },
        // Paper hangat (cream).
        limewash: "#FEEED4", // cream — background utama
        sand: "#F7E3C4", // cream lebih pekat utk bidang pendukung
        // Aksen utama/tombol: terracotta + coral + mustard.
        sage: {
          DEFAULT: "#F47755", // coral orange — aksen utama
          dark: "#9B3618", // terracotta/brick — tombol & hover
          light: "#F8C55C", // mustard — highlight
        },
        // Hairline & ornamen.
        brass: "#9B3618", // terracotta brick
        // Glow hangat (mustard).
        clay: "#F8C55C",
        // Koral & terracotta sebagai nama eksplisit (untuk kejelasan).
        coral: "#F47755",
        terracotta: "#9B3618",
        mustard: "#F8C55C",
        // Teks di atas ground gelap (charcoal).
        bone: "#FEEED4", // cream text on dark
        ash: "#C9BFA8", // secondary on dark (tinted warm)
        // Teks di atas cream.
        ink: "#4E4A45", // charcoal — teks utama
        olivegray: "#666233", // olive green — teks sekunder/pendukung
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
