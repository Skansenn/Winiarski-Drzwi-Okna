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

const SCIEZKA = "/drzwi-zewnetrzne";
const OPIS =
  "Drzwi zewnętrzne do domu z ciepłym montażem – Radom i do 100 km. Wymiana starych drzwi i montaż w stanie surowym, pomoc w doborze, darmowy pomiar i wycena.";

export const metadata: Metadata = metadataStrony({
  tytul: "Drzwi zewnętrzne z montażem – Radom i okolice | Winiarski",
  opis: OPIS,
  sciezka: SCIEZKA,
});

const OKRUSZKI = [
  { nazwa: "Strona główna", href: "/" },
  { nazwa: "Montaż drzwi Radom", href: "/montaz-drzwi-radom" },
  { nazwa: "Drzwi zewnętrzne", href: SCIEZKA },
];

const PYTANIA: Pytanie[] = [
  {
    q: "Czy montujecie drzwi zewnętrzne w domu w stanie surowym?",
    a: "Tak. Pomagamy inwestorom, którzy zamykają stan surowy domu, i osobom, które chcą wymienić stare drzwi wejściowe. W obu przypadkach montujemy drzwi na ciepło.",
  },
  {
    q: "Ile kosztują drzwi zewnętrzne z montażem?",
    a: "Zależy od modelu, wymiaru i wyposażenia. Wybrane modele drzwi wejściowych mamy w stałej promocji za 2200 zł z montażem. Cenę innych drzwi podajemy po bezpłatnym pomiarze – ostateczną, bez ukrytych kosztów.",
  },
  {
    q: "Na czym polega ciepły montaż drzwi zewnętrznych?",
    a: "To montaż warstwowy: pianka wokół ościeżnicy jest zabezpieczona od środka taśmą paroszczelną, a od zewnątrz paroprzepuszczalną. Pianka nie chłonie wilgoci i nie niszczeje od słońca, więc przy drzwiach nie ma mostka termicznego, przeciągów ani pleśni.",
  },
  {
    q: "Jaką klasę antywłamaniową wybrać do domu?",
    a: "Do domów jednorodzinnych najczęściej wybiera się drzwi w klasie RC2 lub RC3 według normy PN-EN 1627. Przy pomiarze podpowiemy, co ma sens w Twoim przypadku, żeby nie przepłacać za parametry, których nie potrzebujesz.",
  },
  {
    q: "Jak szybko zamontujecie drzwi zewnętrzne?",
    a: "Modele dostępne w magazynie pod Radomiem możemy zamontować nawet następnego dnia. Drzwi zamawiane u producenta montujemy w terminie zapisanym w umowie.",
  },
];

export default function DrzwiZewnetrzne() {
  return (
    <main className="w-full overflow-hidden bg-background">
      <DaneUslugi
        nazwa="Montaż drzwi zewnętrznych – Radom i okolice"
        rodzaj="Montaż drzwi zewnętrznych"
        opis={OPIS}
        sciezka={SCIEZKA}
        okruszki={OKRUSZKI}
        pytania={PYTANIA}
        promocja
      />

      <Naglowek
        okruszki={OKRUSZKI}
        nadtytul="Drzwi wejściowe do domu"
        tytul="Drzwi zewnętrzne z ciepłym montażem"
        wstep="Drzwi wejściowe do domu muszą trzymać ciepło, dobrze się zamykać i znosić deszcz, mróz i słońce. Montujemy je przy wymianie starych drzwi i w nowych domach w stanie surowym – zawsze na ciepło, z taśmami i foliami."
        plakietki={[
          "Ciepły montaż warstwowy",
          "Wymiana drzwi i domy w stanie surowym",
          "Bezpłatny pomiar i wycena do 100 km",
          "Pisemna gwarancja",
        ]}
        obraz={{ src: "/drzwi.png", alt: "" }}
      />

      <Sekcja
        tytul="Ciepły montaż drzwi zewnętrznych"
        wstep="Nawet najlepsze drzwi stracą swoje parametry, jeśli zostaną osadzone „na szybko”, tylko na piance. Dlatego drzwi zewnętrzne montujemy warstwowo:"
        waska
      >
        <Lista
          punkty={[
            {
              tytul: "Od środka: taśma paroszczelna",
              opis: "Nie wpuszcza do pianki wilgoci z wnętrza domu, dzięki czemu izolacja nie nasiąka i nie traci właściwości.",
            },
            {
              tytul: "W środku: pianka montażowa",
              opis: "Wypełnia szczelinę między ościeżnicą a murem i izoluje ją przed zimnem.",
            },
            {
              tytul: "Od zewnątrz: taśma paroprzepuszczalna",
              opis: "Chroni piankę przed deszczem i słońcem, a jednocześnie pozwala odparować wilgoci.",
            },
            {
              tytul: "Szczelny próg",
              opis: "Próg to miejsce, przez które najłatwiej ucieka ciepło. Dbamy, żeby był stabilny i szczelny – bez przeciągu przy podłodze.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja
        tytul="Jak dobrać drzwi zewnętrzne do domu"
        wstep="Na te parametry warto patrzeć, porównując oferty. Przy pomiarze pomożemy wybrać model, który pasuje do domu i budżetu."
        tlo="kremowe"
      >
        <Karty
          elementy={[
            {
              tytul: "Ciepło",
              opis: "Szukaj niskiego współczynnika przenikania ciepła U. Według warunków technicznych obowiązujących od 2021 roku drzwi zewnętrzne w nowych budynkach powinny mieć U nie wyższe niż 1,3 W/(m²·K).",
            },
            {
              tytul: "Bezpieczeństwo",
              opis: "Klasa odporności na włamanie według normy PN-EN 1627 – do domów najczęściej wybiera się RC2 lub RC3. Ważne są też zamki, wkładki i bolce antywyważeniowe.",
            },
            {
              tytul: "Wymiar, kierunek i próg",
              opis: "Drzwi zewnętrzne mają zwykle szerokość nominalną 90 cm, rzadziej 80 lub 100 cm. Ustalamy też kierunek otwierania i rodzaj progu – wszystko przy pomiarze.",
            },
            {
              tytul: "Wygląd i przeszklenia",
              opis: "Kolor i wzór warto dobrać do elewacji i okien. Przeszklenie doświetla wiatrołap, ale wpływa na cenę i parametry – doradzimy, co wybrać.",
            },
          ]}
        />
      </Sekcja>

      <Promocja />

      <Sekcja tytul="Montaż drzwi zewnętrznych krok po kroku" tlo="biale" waska>
        <Kroki
          kroki={[
            {
              tytul: "Bezpłatny pomiar",
              opis: "Przyjeżdżamy, mierzymy otwór i sprawdzamy mur. W nowym domu warto znać docelową wysokość podłogi – od niej zależy osadzenie progu.",
            },
            {
              tytul: "Wybór drzwi i umowa",
              opis: "Wybierasz model z magazynu albo zamawiamy drzwi u producenta. Cenę i termin montażu zapisujemy w umowie.",
            },
            {
              tytul: "Demontaż lub przygotowanie otworu",
              opis: "Przy wymianie wyjmujemy stare drzwi, w nowym domu przygotowujemy otwór pod ościeżnicę.",
            },
            {
              tytul: "Ciepły montaż",
              opis: "Osadzamy ościeżnicę w pionie i poziomie, mocujemy ją do muru, wypełniamy szczelinę pianką i zabezpieczamy taśmami z obu stron.",
            },
            {
              tytul: "Regulacja i odbiór",
              opis: "Regulujemy skrzydło, razem sprawdzamy zamki, sprzątamy po sobie i przekazujemy pisemną gwarancję.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja tytul="Drzwi zewnętrzne, które zamontowaliśmy" tlo="kremowe">
        <Zdjecia zdjecia={zdjecia("zewnetrzne")} kolumny={2} />
      </Sekcja>

      <Sekcja tytul="Co mówią klienci">
        <Opinie />
      </Sekcja>

      <Sekcja tytul="Gdzie montujemy drzwi zewnętrzne" tlo="kremowe">
        <Obszar wstep="Montujemy drzwi zewnętrzne w domach w Radomiu i w promieniu do 100 km – w województwach mazowieckim, świętokrzyskim, łódzkim i lubelskim, m.in. w miejscowościach:" />
      </Sekcja>

      <Sekcja tytul="Pytania o drzwi zewnętrzne" waska>
        <Pytania pytania={PYTANIA} />
      </Sekcja>

      <InneUslugi biezaca={SCIEZKA} />
      <Contact />
    </main>
  );
}
