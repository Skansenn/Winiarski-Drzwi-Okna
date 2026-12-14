import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";
import Naglowek from "@/components/podstrony/Naglowek";
import DaneUslugi from "@/components/podstrony/DaneUslugi";
import {
  Sekcja,
  Karty,
  Kroki,
  Lista,
  Pytania,
  Zdjecia,
  Opinie,
  Obszar,
  Promocja,
  InneUslugi,
  type Pytanie,
} from "@/components/podstrony/Bloki";
import { metadataStrony } from "@/lib/seo";
import { zdjecia } from "@/lib/realizacje";

const SCIEZKA = "/drzwi-do-mieszkania";
const OPIS =
  "Wymiana drzwi do mieszkania w bloku – Radom i do 100 km. Cisza od klatki, komplet z zamkami i klamkami, montaż nawet następnego dnia. Darmowy pomiar.";

export const metadata: Metadata = metadataStrony({
  tytul: "Drzwi do mieszkania w bloku z montażem – Radom | Winiarski",
  opis: OPIS,
  sciezka: SCIEZKA,
});

const OKRUSZKI = [
  { nazwa: "Strona główna", href: "/" },
  { nazwa: "Montaż drzwi Radom", href: "/montaz-drzwi-radom" },
  { nazwa: "Drzwi do mieszkania", href: SCIEZKA },
];

const PYTANIA: Pytanie[] = [
  {
    q: "Ile kosztuje wymiana drzwi do mieszkania w bloku?",
    a: "Wybrane modele drzwi wejściowych kupisz u nas z montażem za 2200 zł. W cenie jest skrzydło, ościeżnica, klamki, zamki, demontaż starych drzwi i montaż nowych – bez dopłat za dojazd i uszczelnienia. Cenę innych modeli podajemy po bezpłatnym pomiarze.",
  },
  {
    q: "Jak szybko wymienicie drzwi do mieszkania?",
    a: "Popularne modele mamy w magazynie w Guzowie pod Radomiem, dlatego montaż jest możliwy nawet następnego dnia. Przy drzwiach na zamówienie termin montażu zapisujemy w umowie.",
  },
  {
    q: "Czy potrzebuję zgody spółdzielni na wymianę drzwi?",
    a: "To zależy od budynku. Niektóre spółdzielnie i wspólnoty mają zasady dotyczące wyglądu drzwi od strony klatki albo ich odporności ogniowej. Najlepiej zapytać w administracji przed zamówieniem – przy pomiarze podpowiemy, o co zapytać.",
  },
  {
    q: "Czy nowe drzwi wyciszą mieszkanie?",
    a: "Dobrze dobrane i szczelnie zamontowane drzwi wyraźnie ograniczają hałas z klatki schodowej. Dbamy o dopasowanie skrzydła i ościeżnicy oraz o uszczelnienie, a przy wyborze modelu podpowiemy, na jaką izolacyjność akustyczną zwrócić uwagę.",
  },
  {
    q: "Czy przyjmujecie zlecenie na jedne drzwi?",
    a: "Tak. Pojedyncze drzwi do mieszkania to dla nas tak samo ważne zlecenie jak stolarka do całego domu.",
  },
];

export default function DrzwiDoMieszkania() {
  return (
    <main className="w-full overflow-hidden bg-background">
      <DaneUslugi
        nazwa="Wymiana drzwi do mieszkania w bloku – Radom i okolice"
        rodzaj="Wymiana drzwi wejściowych do mieszkania"
        opis={OPIS}
        sciezka={SCIEZKA}
        okruszki={OKRUSZKI}
        pytania={PYTANIA}
        promocja
      />

      <Naglowek
        okruszki={OKRUSZKI}
        nadtytul="Wymiana drzwi wejściowych w bloku"
        tytul="Drzwi do mieszkania w bloku z montażem"
        wstep="Hałas z klatki schodowej, przeciąg przy podłodze, zamek, który ledwo działa? Wymienimy stare drzwi na nowe – z ościeżnicą, zamkami i klamkami. Popularne modele mamy w magazynie pod Radomiem, więc nie czekasz tygodniami."
        plakietki={[
          "Komplet: skrzydło, ościeżnica, zamki, klamki",
          "Wybrane modele z montażem za 2200 zł",
          "Montaż nawet następnego dnia",
          "Bezpłatny pomiar w Radomiu i do 100 km",
        ]}
        obraz={{ src: "/realizacje/20250829_154230.jpg", alt: "" }}
      />

      <Sekcja tytul="Co zyskujesz, wymieniając drzwi do mieszkania">
        <Karty
          elementy={[
            {
              tytul: "Cisza w mieszkaniu",
              opis: "Dobrze dopasowane skrzydło i ościeżnica oraz porządne uszczelki odcinają dźwięki windy i rozmowy z korytarza.",
            },
            {
              tytul: "Ciepło i koniec z przeciągiem",
              opis: "Stare drzwi często przepuszczają zimne powietrze z klatki. Nowe, szczelnie zamontowane drzwi zatrzymują ciepło w mieszkaniu.",
            },
            {
              tytul: "Bezpieczeństwo",
              opis: "Nowe zamki i solidna ościeżnica chronią mieszkanie lepiej niż wysłużone drzwi sprzed lat.",
            },
            {
              tytul: "Ładniejsze wejście",
              opis: "Okleiny w odcieniach drewna, grafitu czy szarości – zobacz niżej zdjęcia drzwi, które zamontowaliśmy w blokach.",
            },
          ]}
        />
      </Sekcja>

      <Promocja />

      <Sekcja tytul="Jak wymieniamy drzwi w bloku" tlo="biale" waska>
        <Kroki
          kroki={[
            {
              tytul: "Bezpłatny pomiar",
              opis: "Przyjeżdżamy, mierzymy otwór, sprawdzamy kierunek otwierania i stan muru. Podajemy ostateczną cenę.",
            },
            {
              tytul: "Wybór drzwi i termin",
              opis: "Wybierasz model z magazynu albo na zamówienie u producenta. Termin montażu zapisujemy w umowie.",
            },
            {
              tytul: "Wymiana",
              opis: "Wyjmujemy stare drzwi, osadzamy nową ościeżnicę w pionie i poziomie, montujemy skrzydło, zamki i klamki, wszystko uszczelniamy.",
            },
            {
              tytul: "Regulacja i sprzątanie",
              opis: "Regulujemy skrzydło, razem sprawdzamy zamki, sprzątamy po sobie, oddajemy klucze i przekazujemy pisemną gwarancję.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja
        tytul="Zanim zamówisz drzwi do mieszkania"
        wstep="Cztery rzeczy, które warto sprawdzić wcześniej – żeby nowe drzwi pasowały do budynku i do Twoich potrzeb."
        waska
      >
        <Lista
          punkty={[
            {
              tytul: "Zasady spółdzielni lub wspólnoty",
              opis: "Niektóre spółdzielnie i wspólnoty mają wymagania co do drzwi od strony klatki – np. koloru, a w części budynków także odporności ogniowej. Zapytaj w administracji przed zamówieniem.",
            },
            {
              tytul: "Kierunek otwierania",
              opis: "Drzwi są lewe albo prawe – zależy, po której stronie są zawiasy. Najczęściej zostawia się kierunek taki jak w starych drzwiach; sprawdzimy to przy pomiarze.",
            },
            {
              tytul: "Wyciszenie",
              opis: "Jeśli mieszkanie jest przy windzie lub schodach, wybierz drzwi o lepszej izolacyjności akustycznej (podawanej w decybelach). Podpowiemy, które modele sprawdzą się najlepiej.",
            },
            {
              tytul: "Zamki i dodatki",
              opis: "Pomyśl o drugim zamku, wizjerze i progu. Ustalamy je przed montażem, żeby cena była pełna i ostateczna.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja
        tytul="Drzwi do mieszkań, które zamontowaliśmy"
        wstep="Kilka realizacji z bloków – od jasnego dębu po grafit."
        tlo="biale"
      >
        <Zdjecia zdjecia={zdjecia("blok")} />
      </Sekcja>

      <Sekcja tytul="Co mówią klienci">
        <Opinie />
      </Sekcja>

      <Sekcja tytul="Gdzie wymieniamy drzwi do mieszkań" tlo="kremowe">
        <Obszar wstep="Wymieniamy drzwi w blokach na radomskich osiedlach – od Ustronia, Gołębiowa i Michałowa po Borki, Południe i Zamłynie – oraz w miejscowościach w promieniu do 100 km od Radomia, m.in.:" />
      </Sekcja>

      <Sekcja tytul="Pytania o drzwi do mieszkania" waska>
        <Pytania pytania={PYTANIA} />
      </Sekcja>

      <InneUslugi biezaca={SCIEZKA} />
      <Contact />
    </main>
  );
}
