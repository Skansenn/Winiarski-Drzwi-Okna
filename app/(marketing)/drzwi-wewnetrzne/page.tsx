import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";
import Naglowek from "@/components/podstrony/Naglowek";
import DaneUslugi from "@/components/podstrony/DaneUslugi";
import {
  Sekcja,
  Karty,
  Lista,
  Tekst,
  Pytania,
  Zdjecia,
  Opinie,
  Obszar,
  InneUslugi,
  type Pytanie,
} from "@/components/podstrony/Bloki";
import { metadataStrony } from "@/lib/seo";
import { zdjecia } from "@/lib/realizacje";

const SCIEZKA = "/drzwi-wewnetrzne";
const OPIS =
  "Drzwi wewnętrzne z montażem w Radomiu i do 100 km: pokojowe i łazienkowe, także z poszerzeniem otworu. Darmowy pomiar i wycena, sprzątanie po pracy.";

export const metadata: Metadata = metadataStrony({
  tytul: "Drzwi wewnętrzne z montażem – Radom i okolice | Winiarski",
  opis: OPIS,
  sciezka: SCIEZKA,
});

const OKRUSZKI = [
  { nazwa: "Strona główna", href: "/" },
  { nazwa: "Montaż drzwi Radom", href: "/montaz-drzwi-radom" },
  { nazwa: "Drzwi wewnętrzne", href: SCIEZKA },
];

const PYTANIA: Pytanie[] = [
  {
    q: "Czy zamontujecie drzwi wewnętrzne, jeśli otwór jest za wąski?",
    a: "Tak. Jeśli otwór trzeba poszerzyć, robimy to przed montażem. Zakres prac i cenę ustalamy przy bezpłatnym pomiarze.",
  },
  {
    q: "Ile kosztują drzwi wewnętrzne z montażem?",
    a: "Cena zależy od modelu, liczby drzwi i od tego, czy trzeba poszerzać otwory. Podajemy ją po bezpłatnym pomiarze – ostateczną i bez ukrytych kosztów.",
  },
  {
    q: "Jaką ościeżnicę wybrać: regulowaną czy stałą?",
    a: "Regulowana obejmuje ścianę z obu stron i maskuje nierówności, więc dobrze sprawdza się przy remontach i grubszych ścianach. Stała jest prostsza, ale wymaga równego otworu. Doradzimy przy pomiarze.",
  },
  {
    q: "Jak szybko możecie zamontować drzwi wewnętrzne?",
    a: "Popularne modele mamy w magazynie w Guzowie pod Radomiem, więc montaż jest możliwy nawet następnego dnia. Drzwi na zamówienie montujemy w terminie zapisanym w umowie.",
  },
  {
    q: "Czy sprzątacie po montażu?",
    a: "Tak. Po montażu sprzątamy miejsce pracy i razem sprawdzamy, jak działają drzwi, klamki i zamki.",
  },
];

export default function DrzwiWewnetrzne() {
  return (
    <main className="w-full overflow-hidden bg-background">
      <DaneUslugi
        nazwa="Montaż drzwi wewnętrznych – Radom i okolice"
        rodzaj="Montaż drzwi wewnętrznych"
        opis={OPIS}
        sciezka={SCIEZKA}
        okruszki={OKRUSZKI}
        pytania={PYTANIA}
      />

      <Naglowek
        okruszki={OKRUSZKI}
        nadtytul="Drzwi pokojowe i łazienkowe"
        tytul="Drzwi wewnętrzne z montażem"
        wstep="Montujemy drzwi wewnętrzne w mieszkaniach i domach – przy remoncie i w nowym budownictwie. Podejmujemy się też montażu tam, gdzie otwór trzeba najpierw poszerzyć."
        plakietki={[
          "Drzwi pokojowe i łazienkowe",
          "Poszerzanie otworów",
          "Popularne modele od ręki z magazynu",
          "Bezpłatny pomiar do 100 km",
        ]}
        obraz={{ src: "/realizacje/20251205_111436.jpg", alt: "" }}
      />

      <Sekcja tytul="Co obejmuje montaż drzwi wewnętrznych" waska>
        <Lista
          punkty={[
            {
              tytul: "Pomiar każdego otworu",
              opis: "Mierzymy otwory i sprawdzamy ściany, żeby dobrać właściwe ościeżnice – także przy nierównych lub grubszych murach.",
            },
            {
              tytul: "Poszerzenie otworu, gdy trzeba",
              opis: "Jeśli wybrane drzwi nie mieszczą się w starym otworze, poszerzamy go przed montażem. Zakres prac ustalamy przy pomiarze.",
            },
            {
              tytul: "Osadzenie ościeżnic i skrzydeł",
              opis: "Ościeżnice montujemy idealnie w pionie i poziomie, wieszamy skrzydła, zakładamy klamki i zamki.",
            },
            {
              tytul: "Regulacja i sprzątanie",
              opis: "Regulujemy zawiasy tak, żeby drzwi lekko chodziły i nie ocierały, a po pracy sprzątamy.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja tytul="Ościeżnica regulowana czy stała?" tlo="kremowe">
        <Karty
          elementy={[
            {
              tytul: "Ościeżnica regulowana",
              opis: "Obejmuje ścianę z obu stron i maskuje drobne nierówności. Dobrze sprawdza się przy grubszych lub krzywych ścianach i w remontowanych mieszkaniach.",
            },
            {
              tytul: "Ościeżnica stała",
              opis: "Prostsza i zwykle tańsza, ale wymaga równego otworu i odpowiedniej grubości ściany. Podpowiemy, która będzie lepsza w Twoim domu.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja tytul="Wymiary i drzwi do łazienki" waska>
        <Tekst
          akapity={[
            "Drzwi wewnętrzne mają standardowe szerokości nominalne: 60, 70, 80 i 90 cm. Do pokoi najczęściej wybiera się „80”, do łazienek „70” lub „80” – ostateczny wymiar ustalamy przy pomiarze, razem z kierunkiem otwierania.",
            "Drzwi do łazienki i WC powinny przepuszczać powietrze, żeby działała wentylacja – dlatego mają tuleje wentylacyjne albo podcięcie u dołu. Pamiętamy o tym przy doborze modelu.",
          ]}
        />
      </Sekcja>

      <Sekcja tytul="Z naszych realizacji" tlo="biale">
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr] items-start">
          <Zdjecia zdjecia={zdjecia("wewnetrzne")} kolumny={1} />
          <Opinie autorzy={["Aldona S.", "Iwona B."]} kolumny={1} />
        </div>
      </Sekcja>

      <Sekcja tytul="Gdzie montujemy drzwi wewnętrzne" tlo="kremowe">
        <Obszar wstep="Montujemy drzwi wewnętrzne w Radomiu i w promieniu do 100 km – w mieszkaniach, domach i nowych budynkach, m.in. w miejscowościach:" />
      </Sekcja>

      <Sekcja tytul="Pytania o drzwi wewnętrzne" waska>
        <Pytania pytania={PYTANIA} />
      </Sekcja>

      <InneUslugi biezaca={SCIEZKA} />
      <Contact />
    </main>
  );
}
