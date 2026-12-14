import { SITE_URL, FIRMA, MIEJSCOWOSCI } from "@/lib/site";
import type { Okruszek } from "./Naglowek";
import type { Pytanie } from "./Bloki";

/*
 * Dane strukturalne podstrony usługi (JSON-LD): usługa powiązana z firmą ze strony głównej (@id),
 * ścieżka okruszków i pytania z odpowiedziami. Treść pytań musi być taka sama jak na stronie.
 */
export default function DaneUslugi({
  nazwa,
  rodzaj,
  opis,
  sciezka,
  okruszki,
  pytania,
  promocja = false,
}: {
  nazwa: string;
  rodzaj: string;
  opis: string;
  sciezka: string;
  okruszki: Okruszek[];
  pytania: Pytanie[];
  promocja?: boolean;
}) {
  const url = `${SITE_URL}${sciezka}`;

  const usluga = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#usluga`,
    name: nazwa,
    serviceType: rodzaj,
    description: opis,
    url,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      "@id": `${SITE_URL}/#firma`,
      name: FIRMA.nazwa,
      telephone: FIRMA.telefon,
      url: `${SITE_URL}/`,
    },
    areaServed: [
      {
        "@type": "GeoCircle",
        geoMidpoint: { "@type": "GeoCoordinates", latitude: 51.4027, longitude: 21.1471 },
        geoRadius: 100000,
      },
      ...MIEJSCOWOSCI.slice(0, 12).map((m) => ({ "@type": "City", name: m })),
    ],
    ...(promocja && {
      offers: {
        "@type": "Offer",
        name: "Drzwi wejściowe z montażem – stała promocja",
        price: "2200",
        priceCurrency: "PLN",
        description:
          "Wybrane modele drzwi wejściowych: skrzydło, ościeżnica, klamki, zamki, demontaż starych drzwi i montaż nowych. Bez dopłat za dojazd i dodatkowe uszczelnienia.",
        url,
      },
    }),
  };

  const sciezkaOkruszkow = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: okruszki.map((o, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: o.nazwa,
      item: `${SITE_URL}${o.href}`,
    })),
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pytania.map((p) => ({
      "@type": "Question",
      name: p.q,
      acceptedAnswer: { "@type": "Answer", text: p.a },
    })),
  };

  return (
    <>
      {[usluga, sciezkaOkruszkow, faq].map((dane, i) => (
        <script
          key={i}
          type="application/ld+json"
          // „<” zamieniony, żeby tekst nie mógł zamknąć znacznika <script>
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dane).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}
