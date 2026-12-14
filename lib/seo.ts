import type { Metadata } from "next";
import { FIRMA } from "./site";

// Obrazek podglądu (Facebook, Messenger, WhatsApp) wspólny dla wszystkich stron.
const OBRAZEK = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Winiarski Drzwi Okna – montaż drzwi i okien, Radom i okolice",
};

/*
 * Metadane podstrony. Next.js nadpisuje całe `openGraph` z layoutu, gdy strona poda własne,
 * dlatego za każdym razem ustawiamy komplet: obrazek, nazwę witryny, język i adres.
 */
export function metadataStrony({
  tytul,
  opis,
  sciezka,
}: {
  tytul: string;
  opis: string;
  sciezka: string;
}): Metadata {
  return {
    title: { absolute: tytul },
    description: opis,
    alternates: { canonical: sciezka },
    openGraph: {
      type: "website",
      locale: "pl_PL",
      siteName: FIRMA.nazwa,
      url: sciezka,
      title: tytul,
      description: opis,
      images: [OBRAZEK],
    },
    twitter: {
      card: "summary_large_image",
      title: tytul,
      description: opis,
      images: [OBRAZEK.url],
    },
  };
}
