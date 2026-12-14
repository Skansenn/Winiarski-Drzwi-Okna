import { SITE_URL, FIRMA, MIEJSCOWOSCI } from "@/lib/site";
import { faqs } from "@/components/sections/FAQ";

/*
 * Dane strukturalne schema.org (JSON-LD). Niewidoczne na stronie — czytają je Google,
 * Mapy Google oraz modele AI (ChatGPT, Gemini, Perplexity): kto, gdzie, jaki kontakt, co robi.
 */
const firma = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${SITE_URL}/#firma`,
  name: FIRMA.nazwa,
  legalName: FIRMA.pelnaNazwa,
  taxID: FIRMA.nip,
  identifier: { "@type": "PropertyValue", propertyID: "REGON", value: FIRMA.regon },
  url: `${SITE_URL}/`,
  description: FIRMA.opis,
  image: `${SITE_URL}/og.jpg`,
  logo: `${SITE_URL}/icon.png`,
  telephone: FIRMA.telefon,
  email: FIRMA.email,
  foundingDate: FIRMA.rokZalozenia,
  // Wizytówka Google (stały adres CID), jej identyfikator w Knowledge Graph, Facebook i Fixly
  hasMap: FIRMA.mapaGoogle,
  sameAs: [FIRMA.mapaGoogle, "https://www.google.com/search?kgmid=/g/11ywdbl5x4", FIRMA.facebook, FIRMA.fixly],
  founder: { "@type": "Person", name: FIRMA.wlasciciel },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Radom",
    addressRegion: "mazowieckie",
    addressCountry: "PL",
  },
  // Pinezka z wizytówki Google (magazyn w Guzowie pod Radomiem) i godziny jak w wizytówce
  geo: { "@type": "GeoCoordinates", ...FIRMA.wspolrzedne },
  openingHoursSpecification: FIRMA.godziny.map((g) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: g.dni,
    opens: g.od,
    closes: g.do,
  })),
  areaServed: [
    {
      "@type": "GeoCircle",
      geoMidpoint: { "@type": "GeoCoordinates", latitude: 51.4027, longitude: 21.1471 },
      geoRadius: 100000,
    },
    ...MIEJSCOWOSCI.slice(0, 12).map((m) => ({ "@type": "City", name: m })),
    { "@type": "State", name: "mazowieckie" },
    { "@type": "State", name: "świętokrzyskie" },
    { "@type": "State", name: "łódzkie" },
    { "@type": "State", name: "lubelskie" },
  ],
  knowsAbout: [
    "montaż drzwi",
    "wymiana drzwi wejściowych",
    "drzwi do mieszkania w bloku",
    "drzwi zewnętrzne",
    "drzwi wewnętrzne",
    "montaż okien",
    "ciepły montaż",
    "regulacja okien i drzwi",
    "stolarka otworowa",
  ],
  makesOffer: [
    {
      "@type": "Offer",
      name: "Drzwi wejściowe z montażem",
      price: "2200",
      priceCurrency: "PLN",
      description: "Wybrane modele drzwi wejściowych z kompletem (skrzydło, ościeżnica, klamki, zamki), demontażem starych drzwi i montażem.",
      url: `${SITE_URL}/montaz-drzwi-radom`,
      itemOffered: { "@type": "Service", name: "Drzwi wejściowe z pełnym montażem" },
    },
    { "@type": "Offer", url: `${SITE_URL}/montaz-drzwi-radom`, itemOffered: { "@type": "Service", name: "Montaż i wymiana drzwi" } },
    { "@type": "Offer", url: `${SITE_URL}/drzwi-do-mieszkania`, itemOffered: { "@type": "Service", name: "Wymiana drzwi do mieszkania w bloku" } },
    { "@type": "Offer", url: `${SITE_URL}/drzwi-zewnetrzne`, itemOffered: { "@type": "Service", name: "Montaż drzwi zewnętrznych" } },
    { "@type": "Offer", url: `${SITE_URL}/drzwi-wewnetrzne`, itemOffered: { "@type": "Service", name: "Montaż drzwi wewnętrznych" } },
    { "@type": "Offer", url: `${SITE_URL}/montaz-okien-radom`, itemOffered: { "@type": "Service", name: "Montaż okien" } },
    { "@type": "Offer", url: `${SITE_URL}/regulacja-okien-i-drzwi`, itemOffered: { "@type": "Service", name: "Regulacja i serwis okien i drzwi" } },
    { "@type": "Offer", price: "0", priceCurrency: "PLN", itemOffered: { "@type": "Service", name: "Pomiar i wycena" } },
  ],
};

const witryna = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#witryna`,
  url: `${SITE_URL}/`,
  name: FIRMA.nazwa,
  inLanguage: "pl-PL",
  publisher: { "@id": `${SITE_URL}/#firma` },
};

const pytania = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function DaneStrukturalne() {
  return (
    <>
      {[firma, witryna, pytania].map((dane, i) => (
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
