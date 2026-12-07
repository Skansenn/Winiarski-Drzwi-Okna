import type { Metadata } from "next";
import { FIRMA } from "@/lib/site";

const AKTUALIZACJA = "7 grudnia 2026";

export const metadata: Metadata = {
  title: "Polityka prywatności | Winiarski Drzwi Okna",
  description:
    "Jak Winiarski Drzwi Okna przetwarza dane osobowe i korzysta z plików cookie (Google Analytics, Google Ads, Meta Pixel).",
  alternates: { canonical: "/polityka-prywatnosci" },
  openGraph: { url: "/polityka-prywatnosci" },
};

function Sekcja({ tytul, children }: { tytul: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="font-heading font-bold text-2xl text-slate-900 mb-4">{tytul}</h2>
      <div className="space-y-4 text-slate-700 leading-relaxed">{children}</div>
    </section>
  );
}

export default function PolitykaPrywatnosci() {
  return (
    <main className="bg-background py-16 md:py-24">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-heading font-bold text-4xl md:text-5xl text-slate-900 tracking-tight">
          Polityka prywatności
        </h1>
        <p className="mt-4 text-sm text-slate-500">Ostatnia aktualizacja: {AKTUALIZACJA}</p>
        <p className="mt-8 text-slate-700 leading-relaxed">
          Ta polityka wyjaśnia, jakie dane osobowe zbieramy w związku z korzystaniem ze strony{" "}
          <strong>winiarskidrzwiokna.pl</strong> i kontaktem z nami, w jakim celu to robimy oraz jakie masz prawa.
          Stosujemy przepisy RODO (rozporządzenie UE 2016/679) oraz prawa telekomunikacyjnego.
        </p>

        <Sekcja tytul="1. Administrator danych">
          <p>
            Administratorem Twoich danych osobowych jest {FIRMA.wlasciciel}, prowadzący działalność gospodarczą pod
            firmą {FIRMA.pelnaNazwa} (marka {FIRMA.nazwa}), {FIRMA.adresRejestrowy}, NIP {FIRMA.nip}, REGON{" "}
            {FIRMA.regon}, wpisany do Centralnej Ewidencji i Informacji o Działalności Gospodarczej (CEIDG).
          </p>
          <p>
            W sprawach dotyczących danych osobowych możesz pisać na adres{" "}
            <a href={`mailto:${FIRMA.email}`} className="text-primary underline">
              {FIRMA.email}
            </a>{" "}
            lub dzwonić pod numer{" "}
            <a href={`tel:${FIRMA.telefon}`} className="text-primary underline">
              +48 604 257 107
            </a>
            .
          </p>
        </Sekcja>

        <Sekcja tytul="2. Jakie dane zbieramy">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Dane, które podajesz sam</strong>, gdy dzwonisz, piszesz e-mail lub wiadomość na Facebooku: imię
              i nazwisko, numer telefonu, adres e-mail, adres montażu oraz informacje o zamówieniu (np. wymiary
              otworów).
            </li>
            <li>
              <strong>Dane zbierane automatycznie</strong> podczas korzystania ze strony: adres IP, identyfikatory
              plików cookie i urządzenia, typ przeglądarki i systemu, odwiedzone podstrony, czas wizyty, źródło wejścia
              na stronę (np. kliknięta reklama) oraz kliknięcia w numer telefonu lub adres e-mail.
            </li>
          </ul>
        </Sekcja>

        <Sekcja tytul="3. Cele i podstawy prawne">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Odpowiedź na zapytanie, pomiar, wycena i realizacja montażu</strong> – działania przed zawarciem
              umowy i jej wykonanie (art. 6 ust. 1 lit. b RODO).
            </li>
            <li>
              <strong>Prowadzenie księgowości i wystawianie dokumentów sprzedaży</strong> – obowiązek prawny (art. 6
              ust. 1 lit. c RODO).
            </li>
            <li>
              <strong>Dalszy kontakt, obsługa reklamacji i gwarancji, dochodzenie lub obrona roszczeń, bezpieczeństwo
              strony</strong> – nasz prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO).
            </li>
            <li>
              <strong>Statystyki odwiedzin oraz reklamy w Google, Facebooku i Instagramie</strong>, w tym pomiar
              skuteczności reklam i wyświetlanie reklam osobom, które odwiedziły stronę (remarketing) – Twoja zgoda
              (art. 6 ust. 1 lit. a RODO), wyrażona w banerze plików cookie.
            </li>
          </ul>
        </Sekcja>

        <Sekcja tytul="4. Pliki cookie i narzędzia na stronie">
          <p>
            Pliki cookie to małe pliki zapisywane w Twojej przeglądarce. Przy pierwszej wizycie wyświetlamy baner, w
            którym możesz zaakceptować wszystkie pliki cookie, odrzucić je albo wybrać kategorie. Swoją decyzję możesz
            w każdej chwili zmienić – ikoną ustawień plików cookie w rogu strony albo w ustawieniach przeglądarki.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Niezbędne</strong> – zapamiętanie Twojej decyzji w sprawie plików cookie (CookieYes). Działają
              zawsze, bo bez nich strona nie może uszanować Twojego wyboru.
            </li>
            <li>
              <strong>Analityczne – Google Analytics 4</strong> (Google Ireland Limited): liczba odwiedzin, źródła
              ruchu, sposób korzystania ze strony.
            </li>
            <li>
              <strong>Reklamowe – Google Ads</strong> (Google Ireland Limited): pomiar, czy reklama w Google przyniosła
              kontakt, oraz remarketing.
            </li>
            <li>
              <strong>Reklamowe – Meta Pixel</strong> (Meta Platforms Ireland Limited): pomiar skuteczności reklam na
              Facebooku i Instagramie oraz tworzenie grup odbiorców reklam.
            </li>
          </ul>
          <p>
            Narzędziami zarządzamy przez Google Tag Manager. Meta Pixel uruchamia się dopiero po wyrażeniu zgody.
            Narzędzia Google działają w trybie zgody (Google Consent Mode): dopóki nie wyrazisz zgody, nie zapisują
            plików cookie, a do Google trafiają jedynie ograniczone, niepowiązane z Tobą sygnały o wizycie.
          </p>
          <p>
            W sekcji z opiniami wyświetlamy opinie klientów przez usługę Trustindex. Przy jej wczytaniu
            Twoja przeglądarka łączy się z serwerami Trustindex, które otrzymują Twój adres IP.
          </p>
        </Sekcja>

        <Sekcja tytul="5. Komu przekazujemy dane">
          <p>Dane mogą otrzymać wyłącznie podmioty, które pomagają nam prowadzić stronę i firmę:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>dostawca hostingu strony – Vercel Inc.,</li>
            <li>dostawcy narzędzi analitycznych i reklamowych – Google oraz Meta,</li>
            <li>dostawca banera plików cookie – CookieYes,</li>
            <li>dostawca widżetu z opiniami – Trustindex,</li>
            <li>dostawca poczty e-mail, biuro rachunkowe oraz firmy kurierskie i transportowe,</li>
            <li>organy publiczne, gdy wymaga tego prawo.</li>
          </ul>
          <p>Nie sprzedajemy Twoich danych.</p>
        </Sekcja>

        <Sekcja tytul="6. Przekazywanie danych poza Europejski Obszar Gospodarczy">
          <p>
            Google, Meta i Vercel mogą przetwarzać dane także w Stanach Zjednoczonych. Odbywa się to na podstawie
            decyzji Komisji Europejskiej w sprawie ram ochrony danych UE–USA (EU-U.S. Data Privacy Framework) lub
            standardowych klauzul umownych zatwierdzonych przez Komisję Europejską.
          </p>
        </Sekcja>

        <Sekcja tytul="7. Jak długo przechowujemy dane">
          <ul className="list-disc pl-6 space-y-2">
            <li>dane z zapytania, na które nie doszło do zamówienia – do 12 miesięcy od ostatniego kontaktu,</li>
            <li>
              dane związane z zamówieniem – przez czas jego realizacji, a potem do upływu okresu gwarancji, rękojmi i
              przedawnienia roszczeń,
            </li>
            <li>dokumenty księgowe – przez 5 lat od końca roku podatkowego, jak wymagają przepisy,</li>
            <li>
              dane z plików cookie – do wycofania zgody lub przez czas ich ważności (dane w Google Analytics – do 14
              miesięcy).
            </li>
          </ul>
        </Sekcja>

        <Sekcja tytul="8. Twoje prawa">
          <p>Masz prawo do:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>dostępu do swoich danych i otrzymania ich kopii,</li>
            <li>sprostowania danych,</li>
            <li>usunięcia danych lub ograniczenia ich przetwarzania,</li>
            <li>przeniesienia danych,</li>
            <li>sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie,</li>
            <li>
              wycofania zgody w dowolnym momencie – nie wpływa to na zgodność z prawem przetwarzania przed jej
              wycofaniem,
            </li>
            <li>
              wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl).
            </li>
          </ul>
          <p>Aby skorzystać z tych praw, napisz lub zadzwoń do nas – dane kontaktowe są w punkcie 1.</p>
        </Sekcja>

        <Sekcja tytul="9. Dobrowolność i profilowanie">
          <p>
            Podanie danych jest dobrowolne, ale bez numeru telefonu lub adresu nie umówimy pomiaru ani montażu. Na
            podstawie danych z plików cookie Google i Meta mogą dopasowywać wyświetlane Ci reklamy. Nie podejmujemy
            wobec Ciebie decyzji, które opierałyby się wyłącznie na zautomatyzowanym przetwarzaniu i wywoływały skutki
            prawne.
          </p>
        </Sekcja>

        <Sekcja tytul="10. Zmiany polityki">
          <p>
            Gdy zmienią się narzędzia na stronie lub przepisy, zaktualizujemy tę politykę. Aktualna wersja jest zawsze
            dostępna na tej stronie.
          </p>
        </Sekcja>
      </article>
    </main>
  );
}
