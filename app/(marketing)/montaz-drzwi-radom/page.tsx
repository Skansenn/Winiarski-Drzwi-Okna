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
import { REALIZACJE } from "@/lib/realizacje";

const SCIEZKA = "/montaz-drzwi-radom";
const OPIS =
  "Montaż i wymiana drzwi w Radomiu i do 100 km: drzwi do mieszkania w bloku, zewnętrzne i wewnętrzne. Wybrane drzwi z montażem za 2200 zł, darmowy pomiar.";

export const metadata: Metadata = metadataStrony({
  tytul: "Montaż drzwi Radom – wymiana drzwi z montażem | Winiarski",
  opis: OPIS,
  sciezka: SCIEZKA,
});

const OKRUSZKI = [
  { nazwa: "Strona główna", href: "/" },
  { nazwa: "Montaż drzwi Radom", href: SCIEZKA },
];

const PYTANIA: Pytanie[] = [
  {
    q: "Ile kosztuje montaż drzwi w Radomiu?",
    a: "Wybrane modele drzwi wejściowych mamy w stałej promocji za 2200 zł razem z montażem. W cenie jest skrzydło, ościeżnica, klamki, zamki, demontaż starych drzwi i montaż nowych – bez dopłat za dojazd i dodatkowe uszczelnienia. Cenę innych drzwi podajemy po bezpłatnym pomiarze: ostateczną, bez ukrytych kosztów.",
  },
  {
    q: "Jak szybko możecie wymienić drzwi?",
    a: "Najpopularniejsze modele, w tym drzwi z promocji, mamy w magazynie w Guzowie pod Radomiem, więc montaż jest możliwy nawet następnego dnia. Drzwi zamawiane u producenta montujemy w terminie zapisanym w umowie.",
  },
  {
    q: "Czy pomiar i wycena są płatne?",
    a: "Nie. Przyjeżdżamy, mierzymy otwór i podajemy ostateczną cenę bezpłatnie – w Radomiu i w promieniu do 100 km. Wizyta do niczego nie zobowiązuje.",
  },
  {
    q: "Czy wymieniacie pojedyncze drzwi do mieszkania w bloku?",
    a: "Tak. Wymieniamy zarówno pojedyncze drzwi do mieszkań w blokach, jak i stolarkę w nowych domach. Każde zlecenie traktujemy tak samo poważnie.",
  },
  {
    q: "Na czym polega ciepły montaż drzwi?",
    a: "Pianka wokół ościeżnicy jest chroniona taśmami: od środka paroszczelną, od zewnątrz paroprzepuszczalną. Dzięki temu nie chłonie wilgoci, nie niszczeje od słońca i nie tworzy mostka termicznego – przy drzwiach nie wieje i nie pojawia się pleśń.",
  },
  {
    q: "Czy dostanę gwarancję?",
    a: "Tak. Po montażu razem sprawdzamy, jak działają zamki i skrzydło, a Ty dostajesz pisemną gwarancję. Jeśli z czasem drzwi będą wymagały regulacji, przyjedziemy i ustawimy je na miejscu.",
  },
  {
    q: "Gdzie można zobaczyć drzwi przed zakupem?",
    a: "W naszym magazynie w Guzowie pod Radomiem. Zadzwoń wcześniej pod numer 604 257 107 – umówimy się i pokażemy modele na miejscu.",
  },
];

export default function MontazDrzwiRadom() {
  return (
    <main className="w-full overflow-hidden bg-background">
      <DaneUslugi
        nazwa="Montaż i wymiana drzwi – Radom i okolice"
        rodzaj="Montaż drzwi"
        opis={OPIS}
        sciezka={SCIEZKA}
        okruszki={OKRUSZKI}
        pytania={PYTANIA}
        promocja
      />

      <Naglowek
        okruszki={OKRUSZKI}
        nadtytul="Drzwi z montażem · Radom i do 100 km"
        tytul="Montaż i wymiana drzwi w Radomiu i okolicach"
        wstep="Wymieniamy drzwi wejściowe do mieszkań i domów oraz drzwi wewnętrzne. Popularne modele trzymamy w magazynie w Guzowie pod Radomiem, więc montaż bywa możliwy już następnego dnia. Pomiar i wycena są bezpłatne."
        plakietki={[
          "Wybrane drzwi z montażem za 2200 zł",
          "Montaż nawet następnego dnia",
          "Bezpłatny pomiar i wycena do 100 km",
          "Ocena 4,9/5 w opiniach Google",
        ]}
        obraz={{ src: "/drzwi.png", alt: "" }}
      />

      <Sekcja
        tytul="Jakie drzwi montujemy"
        wstep="Od pojedynczych drzwi do mieszkania w bloku po stolarkę w nowym domu. Doradzimy, zmierzymy, przywieziemy i zamontujemy – nie musisz szukać osobno sklepu i ekipy."
      >
        <Karty
          elementy={[
            {
              tytul: "Drzwi do mieszkania w bloku",
              opis: "Nowe drzwi wejściowe odcinają hałas z klatki schodowej i zimne powietrze. Wymieniamy je razem z ościeżnicą, zamkami i klamkami.",
              href: "/drzwi-do-mieszkania",
              link: "Drzwi do mieszkania",
            },
            {
              tytul: "Drzwi zewnętrzne do domu",
              opis: "Drzwi wejściowe do domów jednorodzinnych – przy wymianie starych drzwi i w nowych domach w stanie surowym. Zawsze z ciepłym montażem.",
              href: "/drzwi-zewnetrzne",
              link: "Drzwi zewnętrzne",
            },
            {
              tytul: "Drzwi wewnętrzne",
              opis: "Drzwi pokojowe i łazienkowe z montażem. Podejmujemy się też zleceń, przy których otwór trzeba najpierw poszerzyć.",
              href: "/drzwi-wewnetrzne",
              link: "Drzwi wewnętrzne",
            },
            {
              tytul: "Regulacja i serwis drzwi",
              opis: "Drzwi opadły, ocierają o ościeżnicę albo zamek się zacina? Przyjedziemy i ustawimy wszystko na miejscu.",
              href: "/regulacja-okien-i-drzwi",
              link: "Regulacja drzwi",
            },
          ]}
        />
      </Sekcja>

      <Promocja />

      <Sekcja tytul="Jak wygląda wymiana drzwi – krok po kroku" tlo="biale" waska>
        <Kroki
          kroki={[
            {
              tytul: "Telefon i bezpłatny pomiar",
              opis: "Umawiamy termin, a Andrzej Winiarski przyjeżdża na pomiar osobiście. Sprawdza otwór i mur, doradza w wyborze drzwi i podaje cenę. Wizyta nic nie kosztuje i do niczego nie zobowiązuje.",
            },
            {
              tytul: "Wybór drzwi i jasna umowa",
              opis: "Wybierasz model z magazynu albo zamawiamy drzwi bezpośrednio u producenta. W umowie zapisujemy cenę i termin montażu – bez ukrytych kosztów.",
            },
            {
              tytul: "Demontaż starych drzwi",
              opis: "W dniu montażu wyjmujemy stare drzwi i przygotowujemy otwór pod nową ościeżnicę.",
            },
            {
              tytul: "Montaż i uszczelnienie",
              opis: "Osadzamy ościeżnicę idealnie w pionie i poziomie, mocujemy ją do muru i uszczelniamy. Drzwi zewnętrzne montujemy na ciepło – z taśmami, które chronią piankę przed wilgocią.",
            },
            {
              tytul: "Regulacja, odbiór i sprzątanie",
              opis: "Regulujemy skrzydło, razem sprawdzamy zamki i klamki, sprzątamy po sobie i przekazujemy pisemną gwarancję.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja tytul="Dlaczego klienci wybierają naszą ekipę" waska>
        <Lista
          punkty={[
            {
              tytul: "Drzwi od ręki z magazynu pod Radomiem",
              opis: "Najpopularniejsze modele mamy na miejscu w Guzowie. Nie czekasz tygodniami na dostawę – montaż jest możliwy nawet następnego dnia.",
            },
            {
              tytul: "Własna ekipa, a nie podwykonawcy z łapanki",
              opis: "Przyjeżdżają nasi monterzy, którzy zamontowali już tysiące skrzydeł i biorą pełną odpowiedzialność za swoją pracę.",
            },
            {
              tytul: "Termin wpisany w umowę",
              opis: "Ustalony harmonogram jest dla nas święty. Wiesz, kiedy przyjedziemy i ile potrwają prace.",
            },
            {
              tytul: "Cena znana przed montażem",
              opis: "Po pomiarze dostajesz ostateczną wycenę. W promocji za 2200 zł nie dopłacasz za dojazd ani dodatkowe uszczelnienia.",
            },
            {
              tytul: "W branży od 2006 roku",
              opis: "Firma Andrzeja Winiarskiego montuje stolarkę od 2006 roku. Nazwisko na szyldzie zobowiązuje – wiesz, do kogo wracać.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja
        tytul="Jak wybrać drzwi – krótki poradnik"
        wstep="Kilka rzeczy, które warto wiedzieć przed zakupem. Przy pomiarze omówimy je na konkretnym przykładzie Twojego mieszkania lub domu."
        tlo="kremowe"
      >
        <Karty
          elementy={[
            {
              tytul: "Wymiar i kierunek otwierania",
              opis: "Drzwi oznacza się szerokością nominalną – w mieszkaniach najczęściej 80 lub 90 cm. Drzwi są lewe albo prawe: stań od strony, w którą skrzydło się otwiera (do siebie), i sprawdź, po której stronie są zawiasy.",
            },
            {
              tytul: "Ciepło – współczynnik U",
              opis: "Im niższy współczynnik przenikania ciepła U, tym cieplej. Według warunków technicznych obowiązujących od 2021 roku drzwi zewnętrzne w nowych budynkach powinny mieć U nie wyższe niż 1,3 W/(m²·K).",
            },
            {
              tytul: "Bezpieczeństwo – klasa odporności",
              opis: "Odporność na włamanie opisuje klasa według normy PN-EN 1627. Do domów i mieszkań najczęściej wybiera się RC2 lub RC3. Liczą się też dobre zamki, wkładki i solidna ościeżnica.",
            },
            {
              tytul: "Cisza – izolacyjność akustyczna",
              opis: "W bloku najważniejsze jest wyciszenie od klatki schodowej. Zwróć uwagę na izolacyjność akustyczną drzwi (podawaną w decybelach) i na uszczelki – my zadbamy o szczelny montaż.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja
        tytul="Drzwi, które zamontowaliśmy"
        wstep="Zdjęcia z naszych montaży – drzwi do mieszkań w blokach, drzwi zewnętrzne do domów i drzwi wewnętrzne."
        tlo="biale"
      >
        <Zdjecia zdjecia={REALIZACJE} />
      </Sekcja>

      <Sekcja tytul="Co mówią klienci">
        <Opinie />
      </Sekcja>

      <Sekcja tytul="Gdzie montujemy drzwi" tlo="kremowe">
        <Obszar wstep="Montujemy drzwi w Radomiu i w promieniu do 100 km od miasta – w województwach mazowieckim, świętokrzyskim, łódzkim i lubelskim. Dojeżdżamy m.in. do:" />
      </Sekcja>

      <Sekcja tytul="Pytania o montaż drzwi" waska>
        <Pytania pytania={PYTANIA} />
      </Sekcja>

      <InneUslugi biezaca={SCIEZKA} />
      <Contact />
    </main>
  );
}
