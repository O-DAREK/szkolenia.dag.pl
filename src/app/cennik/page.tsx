import type { Metadata } from "next";
import Link from "next/link";
import { courses } from "@/data/courses";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ChristmasLights } from "@/components/ChristmasLights";

export const metadata: Metadata = {
  title: "Cennik",
  description:
    "Cennik kursów i szkoleń SOC.DAG (ceny netto). Kurs podstawowy bezpłatny, kurs średniozaawansowany 1 800 zł, szkolenie dla pracowników 250 zł za osobę, kurs Incident Response online 3 500 zł (grupa do 8 osób, w BUR z dofinansowaniem 50–80%). Szkolenie z AI dla pracowników: zdalnie, 2 h, 150 zł netto za osobę.",
  alternates: { canonical: "/cennik/" },
};

export default function CennikPage() {
  return (
    <>
      <SiteHeader />

      <main className="mx-auto max-w-4xl px-6 py-12 md:px-10">
        <header className="mb-10">
          <h1 className="text-3xl font-bold md:text-4xl">Cennik</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Kurs podstawowy jest bezpłatny. Pozostałe kursy i szkolenia mają
            stałe ceny, a kurs zaawansowany można kupić z dofinansowaniem z BUR.
            Wszystkie ceny są cenami netto w złotych.
          </p>
        </header>

        {/* Tabela kursów */}
        <section className="mb-12 overflow-x-auto">
          <h2 className="mb-4 text-2xl font-semibold">Kursy otwarte</h2>
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-muted">
                <th scope="col" className="py-3 pr-2 font-medium sm:pr-4">Kurs</th>
                <th scope="col" className="hidden py-3 pr-4 font-medium sm:table-cell">Czas</th>
                <th scope="col" className="py-3 pr-2 font-medium sm:pr-4">Cena</th>
                <th scope="col" className="hidden py-3 font-medium sm:table-cell"></th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.slug} className="border-b border-white/5">
                  <th scope="row" className="py-4 pr-2 font-semibold text-main sm:pr-4">
                    <Link
                      href={`/kursy/${c.slug}/`}
                      className="rounded-sm hover:underline focus-visible:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {c.title}
                    </Link>
                    {c.hours !== "Threat Hunting" && (
                      <span className="mt-1 block text-xs font-normal text-muted sm:hidden">
                        ~{c.hours}
                      </span>
                    )}
                  </th>
                  <td className="hidden py-4 pr-4 text-muted sm:table-cell">
                    {c.hours === "Threat Hunting" ? "—" : `~${c.hours}`}
                  </td>
                  <td className="py-4 pr-2 sm:pr-4">
                    <span
                      className={
                        c.cost === "Bezpłatny"
                          ? "font-semibold text-accent"
                          : "font-semibold text-price"
                      }
                    >
                      {c.price}
                    </span>
                  </td>
                  <td className="hidden py-4 sm:table-cell">
                    <Link
                      href={`/kursy/${c.slug}/`}
                      className="text-sm text-accent hover:underline"
                    >
                      Szczegóły &rarr;
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Kurs zaawansowany w BUR */}
        <section className="mb-12 rounded-lg border border-accent/30 bg-card p-6 md:p-8">
          <h2 className="text-2xl font-semibold">
            Kurs zaawansowany: Incident Response (dofinansowanie BUR)
          </h2>
          <p className="mt-3 text-muted">
            24-godzinne szkolenie z reagowania na incydenty na platformie
            SentinelOne, dostępne w Bazie Usług Rozwojowych (BUR) z
            dofinansowaniem ze środków UE na poziomie{" "}
            <span className="text-main">50–80%</span> wartości netto.
          </p>
          <p className="mt-2 text-sm text-muted">
            Nazwa usługi w BUR:{" "}
            <span className="text-main">
              Cyberbezpieczeństwo – poziom zaawansowany (kurs online).
              Reagowanie na Incydenty Bezpieczeństwa w praktyce.
            </span>
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 p-5">
              <p className="text-xs uppercase tracking-wide text-muted">
                Wersja online
              </p>
              <p className="mt-1 text-2xl font-bold">
                <span className="text-price">3 500 zł</span><span className="text-base font-normal text-muted"> netto / os.</span>
              </p>
            </div>
            <div className="rounded-lg border border-white/10 p-5">
              <p className="text-xs uppercase tracking-wide text-muted">
                Wersja stacjonarna
              </p>
              <p className="mt-1 text-2xl font-bold">
                <span className="text-price">5 200 zł</span><span className="text-base font-normal text-muted"> netto / os.</span>
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted">
            Wersja online: grupa do 8 osób. Cena wersji stacjonarnej obejmuje
            catering i salę. Poziom
            dofinansowania zależy od operatora regionalnego, wielkości firmy i
            statusu uczestnika.
          </p>
        </section>

        {/* Szkolenie z AI */}
        <section
          id="szkolenie-ai"
          className="relative mb-12 rounded-lg border border-accent/30 bg-card p-6 md:p-8"
        >
          <ChristmasLights />
          <h2 className="text-2xl font-semibold">
            Szkolenie z AI dla pracowników: praktyka i bezpieczeństwo danych
          </h2>
          <p className="mt-3 text-muted">
            Dwugodzinne szkolenie zdalne na żywo: jak korzystać z narzędzi AI
            (ChatGPT, Copilot, Gemini) w codziennej pracy, nie narażając danych
            firmy. Bez wiedzy technicznej.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 p-5">
              <p className="text-xs uppercase tracking-wide text-muted">
                Forma
              </p>
              <p className="mt-1 text-2xl font-bold">zdalnie, 2&nbsp;h</p>
            </div>
            <div className="rounded-lg border border-white/10 p-5">
              <p className="text-xs uppercase tracking-wide text-muted">
                Cena
              </p>
              <p className="mt-1 text-2xl font-bold">
                <span className="text-price">150&nbsp;zł</span><span className="text-base font-normal text-muted"> netto / os.</span>
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted">
            Terminy ustalamy indywidualnie.{" "}
            {/* Zwykły link, nie <Link>: strona jest statycznym plikiem z public/ */}
            <a href="/szkolenie-ai-dla-firm/" className="text-accent hover:underline">
              Szczegóły
            </a>
          </p>
        </section>

        {/* Szkolenia zamknięte */}
        <section className="mb-12">
          <h2 className="mb-3 text-2xl font-semibold">
            Szkolenia zamknięte dla firm
          </h2>
          <p className="mb-3 text-muted">
            <span className="text-main">Szkolenie z cyberbezpieczeństwa dla
            pracowników</span> (ok. 2 h, online lub u Was w firmie):{" "}
            <span className="font-semibold text-price">250 zł netto za osobę</span>,
            grupa do 15 osób.
          </p>
          <p className="text-muted">
            Szkolenia o innym zakresie, dla większych zespołów lub łączone z
            wdrożeniem wyceniamy indywidualnie — w zależności od zakresu, liczby
            uczestników i formy (online lub stacjonarnie).{" "}
            <Link href="/kontakt/" className="text-accent hover:underline">
              Zapytaj o wycenę
            </Link>
            .
          </p>
        </section>

        {/* CTA */}
        <section className="rounded-lg border border-accent/30 bg-card p-8 text-center">
          <h2 className="text-xl font-semibold">Potrzebujesz wyceny?</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted">
            Napisz do nas — przygotujemy ofertę dopasowaną do Twoich potrzeb i
            podpowiemy możliwości dofinansowania.
          </p>
          <div className="mt-6">
            <Link
              href="/kontakt/"
              className="inline-block rounded border border-accent bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              ZAPYTAJ O OFERTĘ
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
