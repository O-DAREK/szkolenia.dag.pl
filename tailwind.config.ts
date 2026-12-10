import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Paleta stron DAG (Oliwia Nowicka, 2026-12): fiolet #7567F0, ciemny granat #171A3A, tło #10121B
        bgdark: "#10121b", // tło strony
        card: "#171a3a", // tło kart kursów
        accent: "#7567f0", // fiolet — główny akcent
        "accent-dark": "#5f51e6", // hover akcentu
        accent2: "#9d93f5", // jasny fiolet — drugi akcent (gradienty, tekst akcentu)
        pink: "#f472b6", // trzeci akcent (ikony)
        price: "#fbbf24", // złoty — ceny
        main: "#f1f5f9", // główny tekst
        muted: "#a5b4fc", // przygaszony tekst (lawendowy)
        footer: "#0b0c13", // tło stopki
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
