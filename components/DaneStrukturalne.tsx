import { SITE_URL, FIRMA } from "@/lib/site";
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
  telephone: FIRMA.telefon,
  email: FIRMA.email,
  sameAs: [FIRMA.facebook, FIRMA.opinieGoogle],
  founder: { "@type": "Person", name: FIRMA.wlasciciel },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Radom",
    addressRegion: "mazowieckie",
    addressCountry: "PL",
  },
  areaServed: [
    {
      "@type": "GeoCircle",
      geoMidpoint: { "@type": "GeoCoordinates", latitude: 51.4027, longitude: 21.1471 },
      geoRadius: 100000,
    },
    { "@type": "City", name: "Radom" },
    { "@type": "State", name: "mazowieckie" },
    { "@type": "State", name: "świętokrzyskie" },
    { "@type": "State", name: "łódzkie" },
    { "@type": "State", name: "lubelskie" },
  ],
  knowsAbout: ["montaż okien", "montaż drzwi", "ciepły montaż", "wymiana drzwi wejściowych", "stolarka otworowa"],
  makesOffer: [
    {
      "@type": "Offer",
      name: "Drzwi wejściowe z montażem",
      price: "2200",
      priceCurrency: "PLN",
      itemOffered: { "@type": "Service", name: "Drzwi wejściowe z pełnym montażem" },
    },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Montaż okien" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Ciepły montaż okien i drzwi" } },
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
