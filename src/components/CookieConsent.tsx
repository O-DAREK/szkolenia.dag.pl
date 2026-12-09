"use client";

import { useEffect, useState } from "react";
import {
  CONSENT_KEY,
  OPEN_CONSENT_EVENT,
  loadAnalytics,
  removeAnalyticsCookies,
} from "@/lib/analytics";

// Zgoda na cookies analityczne (Google Analytics przez Google Tag Manager).
// Bez zgody tag Google w ogóle się nie ładuje, więc nic nie trafia do Google
// i nie powstają żadne pliki cookie.

function readConsent(): string | null {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    // Brak dostępu do localStorage (tryb prywatny): traktujemy jak brak decyzji.
    return null;
  }
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = readConsent();
    if (stored === "granted") {
      loadAnalytics();
    }
    if (stored === "denied") {
      // Tag Google zdąża zapisać _ga_* jeszcze przy zamykaniu strony po wycofaniu zgody,
      // dlatego przy odmowie sprzątamy ciasteczka GA przy każdym wczytaniu.
      removeAnalyticsCookies();
    }
    if (stored !== "granted" && stored !== "denied") {
      setVisible(true);
    }
    // Link „Ustawienia cookies” z polityki prywatności prowadzi na /#ustawienia-cookies.
    if (window.location.hash === "#ustawienia-cookies") {
      setVisible(true);
    }

    // Link „Ustawienia cookies” w stopce otwiera baner ponownie.
    const open = () => setVisible(true);
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  function choose(state: "granted" | "denied") {
    const previous = readConsent();
    try {
      localStorage.setItem(CONSENT_KEY, state);
    } catch {
      /* ignorujemy brak localStorage */
    }
    setVisible(false);

    if (state === "granted") {
      loadAnalytics();
      return;
    }

    // Wycofanie zgody: usuwamy ciasteczka GA i przeładowujemy stronę,
    // żeby wyłączyć tag Google, który już działa.
    if (previous === "granted" || window.dagAnalyticsLoaded) {
      removeAnalyticsCookies();
      window.location.reload();
    }
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Zgoda na pliki cookie"
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-[100] border-t border-white/10 bg-footer/95 backdrop-blur"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="max-w-3xl text-sm text-muted">
          Używamy plików cookie Google Analytics (Google Tag), aby analizować ruch
          na stronie. To jedyne cookies, jakie zbieramy — nie stosujemy
          reklamowych ani śledzących. Bez Twojej zgody nie zapisujemy żadnych
          plików cookie. Szczegóły w{" "}
          <a href="/polityka-prywatnosci/" className="text-accent hover:underline">
            polityce prywatności
          </a>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="rounded border border-accent px-5 py-2.5 text-sm font-semibold text-main transition-colors hover:bg-accent hover:text-white"
          >
            Odrzucam
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="rounded border border-accent px-5 py-2.5 text-sm font-semibold text-main transition-colors hover:bg-accent hover:text-white"
          >
            Akceptuję
          </button>
        </div>
      </div>
    </div>
  );
}
