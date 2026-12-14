import type { Metadata } from "next";
import Link from "next/link";
import Contact from "@/components/sections/Contact";
import Naglowek from "@/components/podstrony/Naglowek";
import DaneUslugi from "@/components/podstrony/DaneUslugi";
import {
  Sekcja,
  Karty,
  Kroki,
  Tekst,
  Pytania,
  Opinie,
  Obszar,
  InneUslugi,
  type Pytanie,
} from "@/components/podstrony/Bloki";
import { metadataStrony } from "@/lib/seo";

const SCIEZKA = "/regulacja-okien-i-drzwi";
const OPIS =
  "Opadające skrzydło, wiejące uszczelki, ciężko chodząca klamka? Regulacja i serwis okien oraz drzwi w Radomiu i okolicach. Zadzwoń: 604 257 107.";

export const metadata: Metadata = metadataStrony({
  tytul: "Regulacja okien i drzwi – serwis stolarki, Radom | Winiarski",
  opis: OPIS,
  sciezka: SCIEZKA,
});

const OKRUSZKI = [
  { nazwa: "Strona główna", href: "/" },
  { nazwa: "Regulacja okien i drzwi", href: SCIEZKA },
];

const PYTANIA: Pytanie[] = [
  {
    q: "Kiedy przestawić okna na tryb zimowy?",
    a: "Najlepiej jesienią, przed pierwszymi mrozami. Wiosną warto wrócić do trybu letniego, żeby uszczelki wolniej się zużywały.",
  },
  {
    q: "Dlaczego drzwi opadają i ocierają o próg?",
    a: "Najczęściej z czasem rozregulowują się zawiasy, a skrzydło lekko opada pod własnym ciężarem. Zwykle wystarczy regulacja zawiasów – bez wymiany drzwi.",
  },
  {
    q: "Jak często regulować okna?",
    a: "Wystarczy przegląd raz w roku: sprawdzenie docisku, smarowanie okuć i ocena uszczelek. Częściej tylko wtedy, gdy coś zaczyna chodzić ciężko albo wieje.",
  },
  {
    q: "Czy wiejące okno da się naprawić bez wymiany?",
    a: "Często tak. Jeśli przyczyną jest słaby docisk lub rozregulowane skrzydło, wystarczy regulacja. Jeśli zużyły się uszczelki, a rama jest w dobrym stanie, uszczelki da się wymienić. Ocenimy to na miejscu.",
  },
];

export default function RegulacjaOkienIDrzwi() {
  return (
    <main className="w-full overflow-hidden bg-background">
      <DaneUslugi
        nazwa="Regulacja i serwis okien oraz drzwi – Radom i okolice"
        rodzaj="Regulacja okien i drzwi"
        opis={OPIS}
        sciezka={SCIEZKA}
        okruszki={OKRUSZKI}
        pytania={PYTANIA}
      />

      <Naglowek
        okruszki={OKRUSZKI}
        nadtytul="Serwis okien i drzwi"
        tytul="Regulacja okien i drzwi w Radomiu i okolicach"
        wstep="Okno, które trudno domknąć, albo drzwi ocierające o ościeżnicę zwykle nie wymagają wymiany – wystarczy fachowa regulacja. Nie znikamy po montażu: gdy skrzydło opadnie albo okna trzeba przestawić przed zimą, przyjeżdżamy i ustawiamy wszystko na miejscu."
        plakietki={[
          "Regulacja skrzydeł i docisku",
          "Przestawienie okien na tryb zimowy",
          "Regulacja drzwi: zawiasy i zamki",
          "Radom i okolice do 100 km",
        ]}
      />

      <Sekcja tytul="Kiedy okno lub drzwi trzeba wyregulować">
        <Karty
          elementy={[
            {
              tytul: "Skrzydło opada lub ociera",
              opis: "Okno trudno domknąć, a drzwi szorują o próg lub ościeżnicę. Zwykle wystarczy ustawić zawiasy.",
            },
            {
              tytul: "Wieje przy oknie lub drzwiach",
              opis: "Czujesz przeciąg albo przy wietrze słychać świst. Docisk skrzydła jest za słaby lub uszczelki straciły elastyczność.",
            },
            {
              tytul: "Klamka chodzi ciężko",
              opis: "Klamka się zacina albo trzeba mocno dociskać skrzydło. Okucia są rozregulowane lub wymagają smarowania.",
            },
            {
              tytul: "Zamek się zacina",
              opis: "Klucz trudno przekręcić, a rygle nie trafiają w zaczepy. To częsty znak, że drzwi lekko opadły.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja tytul="Tryb zimowy i letni w oknach" tlo="biale" waska>
        <Tekst
          akapity={[
            "Większość okien PCV ma regulowany docisk skrzydła do ramy. Jesienią, przed mrozami, warto go zwiększyć – to tak zwany tryb zimowy, w którym okno jest szczelniejsze. Wiosną docisk się zmniejsza (tryb letni), żeby uszczelki się nie zgniatały i dłużej zachowały elastyczność.",
            "Producenci okuć zalecają przegląd i smarowanie okuć co najmniej raz w roku. Przy regulacji sprawdzamy też docisk, zawiasy i stan uszczelek.",
          ]}
        />
      </Sekcja>

      <Sekcja tytul="Regulacja czy wymiana?" waska>
        <div className="space-y-5 text-slate-700 text-lg leading-relaxed max-w-3xl">
          <p>
            Jeśli rama i szyby są w dobrym stanie, a problemem jest docisk, opadające skrzydło lub zacinająca się
            klamka – zwykle wystarczy regulacja. Jeśli okno lub drzwi są pęknięte, zbutwiałe albo mocno przemarzają,
            powiemy wprost, że lepiej je wymienić, i przygotujemy bezpłatną wycenę.
          </p>
          <p>
            Zobacz, jak wygląda u nas{" "}
            <Link href="/montaz-okien-radom" className="text-primary underline">
              wymiana okien
            </Link>{" "}
            i{" "}
            <Link href="/montaz-drzwi-radom" className="text-primary underline">
              montaż drzwi
            </Link>
            .
          </p>
          <p>
            Masz okna lub drzwi zamontowane przez inną firmę? Zadzwoń i opisz problem – powiemy, czy możemy pomóc.
          </p>
        </div>
      </Sekcja>

      <Sekcja tytul="Jak umówić regulację" tlo="biale" waska>
        <Kroki
          kroki={[
            {
              tytul: "Zadzwoń i opisz problem",
              opis: "Powiedz, co się dzieje: czy opada skrzydło, wieje, zacina się klamka albo zamek.",
            },
            {
              tytul: "Umawiamy wizytę",
              opis: "Ustalamy dogodny termin przyjazdu – w Radomiu i w promieniu do 100 km.",
            },
            {
              tytul: "Regulacja na miejscu",
              opis: "Ustawiamy zawiasy i docisk, sprawdzamy okucia i zamki. Na koniec razem sprawdzamy, czy wszystko działa.",
            },
          ]}
        />
      </Sekcja>

      <Sekcja tytul="Co mówią klienci">
        <Opinie />
      </Sekcja>

      <Sekcja tytul="Gdzie dojeżdżamy" tlo="kremowe">
        <Obszar
          pomiar={false}
          wstep="Regulujemy okna i drzwi w Radomiu i w promieniu do 100 km od miasta, m.in. w miejscowościach:"
        />
      </Sekcja>

      <Sekcja tytul="Pytania o regulację okien i drzwi" waska>
        <Pytania pytania={PYTANIA} />
      </Sekcja>

      <InneUslugi biezaca={SCIEZKA} />
      <Contact />
    </main>
  );
}
