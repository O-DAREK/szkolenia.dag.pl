import Image from "next/image";
import Link from "next/link";
import { courses } from "@/data/courses";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SOC.DAG",
  alternateName: "DAG s.c.",
  description:
    "Centrum Bezpieczeństwa — kursy i szkolenia z cyberbezpieczeństwa dla firm i specjalistów IT.",
  url: "https://soc.dag.pl",
  email: "kontakt@soc.dag.pl",
  telephone: "+48221007777",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ul. Dobra 22/24 lok. 12",
    postalCode: "00-388",
    addressLocality: "Warszawa",
    addressCountry: "PL",
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "Certyfikat Standardu Usług Szkoleniowo-Rozwojowych Polskiej Izby Firm Szkoleniowych (SUS 3.0)",
    credentialCategory: "certyfikat jakości usług szkoleniowych",
    identifier: "DEKRA/SUS/001429",
    dateCreated: "2026-09-23",
    expires: "2029-09-22",
    url: "https://soc.dag.pl/dokumenty/certyfikat-sus-3-0.pdf",
    image: "https://soc.dag.pl/img/certyfikat-sus-3-0-miniatura.jpg",
    recognizedBy: {
      "@type": "Organization",
      name: "DEKRA Certification Sp. z o.o.",
      url: "https://www.dekra-certification.com.pl",
    },
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Kursy cyberbezpieczeństwa",
    itemListElement: courses.map((c) => ({
      "@type": "Course",
      name: c.title,
      description: c.ldDesc,
      url: `https://soc.dag.pl/kursy/${c.slug}/`,
      provider: { "@type": "Organization", name: "SOC.DAG" },
    })),
  },
};

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true">
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20a7 7 0 0 1 14 0" strokeLinecap="round" />
  </svg>
);
const AimIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true">
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);


export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader />

      <main>
        {/* SEKCJA HERO */}
        <section className="hero-grid px-5 py-20 text-center md:py-28">
          <h1 className="mx-auto max-w-4xl font-display text-3xl font-bold uppercase leading-snug tracking-wide text-gradient md:text-4xl">
            Wzmacniaj cyfrową obronę swojej
            <br />
            firmy z kursami DAG
          </h1>
          <p className="mt-6">
            <a
              href="#certyfikat"
              className="inline-flex items-center gap-3 rounded-full border border-accent/40 py-1.5 pl-1.5 pr-4 text-left text-sm text-muted transition-colors hover:border-accent hover:text-main"
            >
              <Image
                src="/img/logo-sus-3-0.png"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 shrink-0 rounded-[6px]"
              />
              <span>
                Certyfikat jakości <strong className="font-semibold text-main">SUS 3.0</strong> Polskiej Izby Firm Szkoleniowych
              </span>
            </a>
          </p>
        </section>

        {/* SEKCJA KART KURSÓW */}
        <section id="kursy" className="mx-auto max-w-[1400px] px-6 pb-20 pt-5 md:px-10">
          <h2 className="sr-only">Nasze kursy cyberbezpieczeństwa</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {courses.map((c) => (
              <article
                key={c.slug}
                className="card-glow flex flex-col rounded-lg border border-white/5 bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-accent"
              >
                <div className="flex flex-grow flex-col p-7">
                  {/* Grafika kursu w miejscu dawnej ikony. Czarne tło znika
                      (mix-blend-mode: lighten), zostaje neon na tle karty. */}
                  <Link
                    href={`/kursy/${c.slug}/`}
                    tabIndex={-1}
                    className="relative -mx-4 -mt-3 mb-3 block aspect-video"
                  >
                    <Image
                      src={c.image}
                      alt={c.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 320px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover mix-blend-lighten"
                    />
                  </Link>
                  <h3 className="mb-4 text-center text-lg font-semibold">
                    {c.title}{" "}
                    <span className="whitespace-nowrap text-muted">({c.hours})</span>
                  </h3>
                  <p className="mb-5 flex-grow text-sm text-muted">{c.desc}</p>
                  <ul className="mb-6 space-y-3 text-sm text-muted">
                    <li className="flex items-start gap-2.5">
                      <span className="text-accent">
                        <UserIcon />
                      </span>
                      <span>{c.audienceShort}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-accent">
                        <AimIcon />
                      </span>
                      <span>{c.outcomeShort}</span>
                    </li>
                  </ul>
                  <Link
                    href={`/kursy/${c.slug}/`}
                    className="mt-auto block rounded border border-accent/30 py-3 text-center text-sm text-accent transition-colors hover:border-accent hover:bg-accent/10"
                  >
                    ZOBACZ SZCZEGÓŁY &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SEKCJA CERTYFIKATU SUS 3.0 */}
        <section id="certyfikat" className="mx-auto max-w-[1000px] scroll-mt-24 px-6 pb-20 md:px-10">
          <div className="grid items-center gap-8 rounded-lg border border-white/5 bg-card p-7 md:grid-cols-[220px_1fr] md:p-10">
            <a
              href="/dokumenty/certyfikat-sus-3-0.pdf"
              target="_blank"
              rel="noopener"
              title="Otwórz certyfikat SUS 3.0 (PDF)"
              className="mx-auto block w-44 transition-transform duration-300 hover:-translate-y-1 md:w-full"
            >
              <Image
                src="/img/certyfikat-sus-3-0-miniatura.jpg"
                alt="Certyfikat SUS 3.0 wydany przez DEKRA Certification dla DAG s.c., nr DEKRA/SUS/001429 — otwiera PDF"
                width={440}
                height={622}
                className="h-auto w-full rounded shadow-lg"
              />
            </a>
            <div>
              <div className="mb-4 flex items-center gap-4">
                <Image
                  src="/img/logo-sus-3-0.png"
                  alt="Logo standardu SUS 3.0 Polskiej Izby Firm Szkoleniowych"
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded-lg"
                />
                <h2 className="font-display text-2xl font-bold text-gradient">
                  Czy szkolenia DAG mają certyfikat jakości?
                </h2>
              </div>
              <p className="mb-5 text-muted">
                Tak. DAG s.c. posiada certyfikat Standardu Usług Szkoleniowo-Rozwojowych
                Polskiej Izby Firm Szkoleniowych (SUS 3.0). Audyt przeprowadziła
                niezależna jednostka DEKRA Certification Sp. z o.o., potwierdzając,
                że wdrożyliśmy wymagania standardu i skutecznie je realizujemy.
              </p>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                <dt className="text-muted">Standard</dt>
                <dd>SUS 3.0 (Polska Izba Firm Szkoleniowych)</dd>
                <dt className="text-muted">Jednostka certyfikująca</dt>
                <dd>DEKRA Certification Sp. z o.o.</dd>
                <dt className="text-muted">Nr certyfikatu</dt>
                <dd>DEKRA/SUS/001429</dd>
                <dt className="text-muted">Ważność</dt>
                <dd>od 23.09.2026 do 22.09.2029</dd>
              </dl>
              <a
                href="/dokumenty/certyfikat-sus-3-0.pdf"
                target="_blank"
                rel="noopener"
                className="mt-6 inline-block text-sm text-accent hover:underline"
              >
                Zobacz certyfikat (PDF) &rarr;
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
