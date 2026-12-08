"use client";

import { OPEN_CONSENT_EVENT } from "@/lib/analytics";

// Link „Ustawienia cookies” w stopce: otwiera baner zgody, żeby zmienić decyzję.
export function CookieSettingsLink() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
      className="transition-colors hover:text-accent"
    >
      Ustawienia cookies
    </button>
  );
}
