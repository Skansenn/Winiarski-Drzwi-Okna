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
  Opinie,
  Obszar,
  InneUslugi,
  type Pytanie,
} from "@/components/podstrony/Bloki";
import { metadataStrony } from "@/lib/seo";

const SCIEZKA = "/montaz-okien-radom";
const OPIS =
  "Wymiana okien PCV, aluminiowych i drewnianych w Radomiu i do 100 km. Ciepły montaż warstwowy, termin w umowie, darmowy pomiar i wycena. Tel. 604 257 107.";

export const metadata: Metadata = metadataStrony({
  tytul: "Montaż i wymiana okien Radom – ciepły montaż | Winiarski",
  opis: OPIS,
  sciezka: SCIEZKA,
});

const OKRUSZKI = [
  { nazwa: "Strona główna", href: "/" },
  { nazwa: "Montaż okien Radom", href: SCIEZKA },
];

const PYTANIA: Pytanie[] = [
  {
    q: "Ile czeka się na montaż okien?",
    a: "Okna zamawiamy u producenta zaraz po podpisaniu umowy, żeby skrócić czas oczekiwania. Termin montażu zapisujemy w umowie – dokładnie wiesz, kiedy przyjedziemy.",
  },
  {
    q: "Na czym polega ciepły montaż okien?",
    a: "To montaż warstwowy. Pianka, która wypełnia szczelinę między oknem a murem, jest zabezpieczona od środka taśmą paroszczelną, a od zewnątrz paroprzepuszczalną. Dzięki temu nie chłonie wilgoci, nie niszczeje od słońca i nie powstaje mostek termiczny – wokół okna nie ucieka ciepło i nie pojawia się pleśń.",
  },
  {
    q: "Jakie okna wybrać do bloku, a jakie do domu?",
    a: "W bloku najważniejsze jest zwykle wyciszenie od ulicy i sąsiadów, w domu jednorodzinnym – ochrona przed utratą ciepła. Doradzimy profile i szyby tak, żeby nie przepłacać za parametry, których nie potrzebujesz.",
  },
  {
    q: "Czy pomiar i wycena okien są płatne?",
    a: "Nie. Pomiar i wycena są bezpłatne w promieniu do 100 km od Radomia i do niczego nie zobowiązują.",
  },
  {
    q: "Czy dostanę gwarancję na montaż okien?",
    a: "Tak. Po montażu przekazujemy pisemną gwarancję, a jeśli z czasem okno będzie wymagało regulacji, przyjedziemy i ustawimy je na miejscu.",
  },
];

export default function MontazOkienRadom() {
  return (
    <main className="w-full overflow-hidden bg-background">
      <DaneUslugi
        nazwa="Montaż i wymiana okien – Radom i okolice"
        rodzaj="Montaż okien"
        opis={OPIS}
        sciezka={SCIEZKA}
        okruszki={OKRUSZKI}
        pytania={PYTANIA}
      />

      <Naglowek
        okruszki={OKRUSZKI}
        nadtytul="Okna PCV, aluminiowe i drewniane"
        tytul="Montaż i wymiana okien w Radomiu i okolicach"
        wstep="Dobieramy i montujemy okna w blokach, domach jednorodzinnych i nowych budynkach. Montujemy je na ciepło – z taśmami i foliami – żeby nie przepuszczały zimna ani wilgoci. Termin montażu zapisujemy w umowie."
        plakietki={[
          "Okna PCV, aluminiowe i drewniane",
          "Ciepły montaż warstwowy",
          "Termin wpisany w umowę",
          "Bezpłatny pomiar i wycena do 100 km",
        ]}
      />

      <Sekcja
        tytul="Jakie okna montujemy"
        wstep="Nie musisz szukać osobno sprzedawcy i ekipy montażowej. Doradzimy, zamówimy i zamontujemy."
      >
        <Karty
          kolumny={3}
          elementy={[
            {
              tytul: "Okna PCV",
              opis: "Najczęściej wybierane: ciepłe, łatwe w utrzymaniu, dostępne w wielu kolorach, także w okleinach drewnopodobnych.",
            },
            {
              tytul: "Okna aluminiowe",
              opis: "Smukłe, sztywne profile do dużych przeszkleń i nowoczesnych elewacji. Trwałe i odporne na warunki pogodowe.",
            },
            {
              tytul: "Okna drewniane",
              opis: "Naturalny wygląd i dobre parametry cieplne. Wymagają okresowej konserwacji powłok.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja tytul="Okna do bloku i do domu" tlo="biale" waska>
        <Lista
          punkty={[
            {
              tytul: "Do bloku: cisza",
              opis: "W mieszkaniu przy ruchliwej ulicy najważniejsze jest wyciszenie. Dobierzemy okna o odpowiedniej izolacyjności akustycznej – bez przepłacania za zbędne parametry.",
            },
            {
              tytul: "Do domu: ciepło",
              opis: "W domu jednorodzinnym liczy się przede wszystkim ochrona przed utratą ciepła – niski współczynnik Uw i ciepły montaż.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja
        tytul="Ciepły montaż okien – trzy warstwy"
        wstep="Zwykły montaż „tylko na piankę” z czasem przepuszcza wilgoć i zimno: pianka niszczeje od słońca i wody, a w narożnikach pojawia się pleśń. Dlatego montujemy warstwowo:"
        waska
      >
        <Lista
          punkty={[
            {
              tytul: "Od środka: taśma paroszczelna",
              opis: "Zatrzymuje wilgoć z wnętrza domu, żeby nie wnikała w piankę.",
            },
            {
              tytul: "W środku: pianka montażowa",
              opis: "Wypełnia szczelinę między oknem a murem i izoluje przed zimnem.",
            },
            {
              tytul: "Od zewnątrz: taśma paroprzepuszczalna",
              opis: "Chroni piankę przed deszczem i słońcem, a jednocześnie pozwala odparować wilgoci.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja
        tytul="Na co zwrócić uwagę, wybierając okna"
        wstep="Te parametry znajdziesz w każdej ofercie. Przy pomiarze wyjaśnimy, które są ważne w Twoim przypadku."
        tlo="kremowe"
      >
        <Karty
          elementy={[
            {
              tytul: "Współczynnik Uw",
              opis: "Mówi, ile ciepła ucieka przez całe okno – im niższy, tym lepiej. Od 2021 roku okna w nowych budynkach powinny mieć Uw nie wyższe niż 0,9 W/(m²·K).",
            },
            {
              tytul: "Pakiet szybowy",
              opis: "Okna dwu- lub trzyszybowe. Trzy szyby to zwykle lepsza izolacja cieplna, ale też większa waga i cena – podpowiemy, kiedy się opłacają.",
            },
            {
              tytul: "Izolacyjność akustyczna",
              opis: "Przy ruchliwej ulicy, torach czy przystanku zwróć uwagę na parametr akustyczny okna, podawany w decybelach (dB).",
            },
            {
              tytul: "Okucia i dodatki",
              opis: "Mikrowentylacja, nawiewniki, klamki z kluczykiem – drobiazgi, które ułatwiają życie. Wszystko ustalamy przed zamówieniem.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja tytul="Jak wygląda wymiana okien" tlo="biale" waska>
        <Kroki
          kroki={[
            {
              tytul: "Bezpłatny pomiar i doradztwo",
              opis: "Przyjeżdżamy, mierzymy otwory i doradzamy, jakie okna sprawdzą się w Twoim domu. Dostajesz ostateczną wycenę bez ukrytych kosztów.",
            },
            {
              tytul: "Umowa i zamówienie u producenta",
              opis: "Podpisujemy prostą umowę z terminem montażu i od razu zamawiamy okna u producenta, żeby skrócić czas oczekiwania.",
            },
            {
              tytul: "Demontaż starych okien",
              opis: "W dniu montażu wyjmujemy stare okna i przygotowujemy otwory.",
            },
            {
              tytul: "Ciepły montaż",
              opis: "Osadzamy okna w pionie i poziomie, kotwimy je do muru, wypełniamy szczeliny pianką i zabezpieczamy ją taśmami od środka i z zewnątrz.",
            },
            {
              tytul: "Regulacja, odbiór i sprzątanie",
              opis: "Regulujemy skrzydła, razem sprawdzamy działanie okuć, sprzątamy po sobie i przekazujemy pisemną gwarancję.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja tytul="Co mówią klienci">
        <Opinie />
      </Sekcja>

      <Sekcja tytul="Gdzie montujemy okna" tlo="kremowe">
        <Obszar wstep="Wymieniamy okna w Radomiu i w promieniu do 100 km – w województwach mazowieckim, świętokrzyskim, łódzkim i lubelskim, m.in. w miejscowościach:" />
      </Sekcja>

      <Sekcja tytul="Pytania o montaż okien" waska>
        <Pytania pytania={PYTANIA} />
      </Sekcja>

      <InneUslugi biezaca={SCIEZKA} />
      <Contact />
    </main>
  );
}
