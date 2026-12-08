// Google Analytics przez kontener Google Tag Manager, ładowany dopiero po zgodzie na cookies.
// Kontener GTM-5WDHBZBD sam wysyła dane do usług GA4 (szkolenia.dag.pl i dag.pl),
// dlatego w kodzie nie ma gtag('config') ani identyfikatorów G-....

export const CONSENT_KEY = "cookie-consent"; // "granted" | "denied"

// Zdarzenie, które otwiera baner zgody ponownie (link „Ustawienia cookies” w stopce).
export const OPEN_CONSENT_EVENT = "dag:cookie-settings";

declare global {
  interface Window {
    dagAnalyticsLoaded?: boolean;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function loadAnalytics() {
  if (window.dagAnalyticsLoaded) {
    return;
  }
  window.dagAnalyticsLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  // Tylko statystyki: funkcje reklamowe Google (remarketing, sygnały reklamowe) zawsze wyłączone,
  // zgodnie z polityką cookies. Tagi Google w kontenerze GTM respektują ten tryb zgody.
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  window.gtag("js", new Date());

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtm.js?id=GTM-5WDHBZBD";
  document.head.appendChild(script);
}

// Usuwa ciasteczka Google Analytics (_ga i _ga_*) z domeny .dag.pl i z bieżącego hosta.
export function removeAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));
  const expired = "expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  for (const name of names) {
    document.cookie = `${name}=; ${expired}; domain=.dag.pl`;
    document.cookie = `${name}=; ${expired}; domain=${location.hostname}`;
    document.cookie = `${name}=; ${expired}`;
  }
}
