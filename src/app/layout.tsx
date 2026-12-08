import type { Metadata } from "next";
import { Inter, Exo_2 } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { CookieConsent } from "@/components/CookieConsent";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

// Font wyświetlany w nagłówku hero (propozycja — do zmiany, jeśli Łukasz woli inny).
const display = Exo_2({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SOC.DAG — Kursy cyberbezpieczeństwa",
    template: "%s | SOC.DAG",
  },
  description:
    "SOC.DAG · Centrum Bezpieczeństwa. Kursy i szkolenia z cyberbezpieczeństwa — od świadomości dla pracowników MŚP po zaawansowany threat hunting na platformie SentinelOne.",
  metadataBase: new URL("https://soc.dag.pl"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl" className={`${inter.variable} ${display.variable}`}>
      <body className="min-h-screen bg-bgdark font-sans text-main antialiased">
        {/* Google Analytics (kontener GTM) ładuje się dopiero po zgodzie, patrz CookieConsent. */}

        {/* Pasek nawigacji między stronami DAG (dag.pl, soc, os, szkolenia), wstawiany na samą górę. */}
        <Script src="/dag-pasek/pasek.js" strategy="afterInteractive" />

        {children}

        <CookieConsent />
      </body>
    </html>
  );
}
