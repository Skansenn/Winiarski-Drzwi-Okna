// Jedyny, docelowy adres strony. http://, wersja bez www i *.vercel.app
// przekierowują lub wskazują tutaj — dzięki temu Google indeksuje tylko ten adres.
export const SITE_URL = "https://www.winiarskidrzwiokna.pl";

// Dane firmy w jednym miejscu (dane strukturalne, llms.txt). Treść jak na stronie.
export const FIRMA = {
  nazwa: "Winiarski Drzwi Okna",
  wlasciciel: "Andrzej Winiarski",
  // Dane z CEIDG (wpis aktywny, sprawdzone 2026-12-07). Działalność od 1.10.2006.
  pelnaNazwa: "„MAT-BUD” Andrzej Winiarski",
  adresRejestrowy: "Majdów 40, 26-500 Szydłowiec",
  rokZalozenia: "2006",
  nip: "7991875245",
  regon: "140685021",
  telefon: "+48604257107",
  telefonCzytelny: "604 257 107",
  email: "oknadrzwi.winiarski@op.pl",
  facebook: "https://www.facebook.com/profile.php?id=61575779140347",
  // Wizytówka Google (Mapy) – opinie klientów
  opinieGoogle:
    "https://www.google.com/maps/search/?api=1&query=Winiarski%20Drzwi%20Okna&query_place_id=ChIJ1QiA7r9bGEcROOBXX5Akc4E",
  // Stały adres wizytówki w Mapach (CID) i formularz „Napisz opinię”
  mapaGoogle: "https://maps.google.com/?cid=9327839455707914296",
  napiszOpinie: "https://search.google.com/local/writereview?placeid=ChIJ1QiA7r9bGEcROOBXX5Akc4E",
  // Profil na Fixly (Andrzej Winiarski, MAT-BUD)
  fixly: "https://fixly.pl/profil/pQJBlwfa",
  // Pinezka wizytówki Google (magazyn w Guzowie pod Radomiem)
  wspolrzedne: { latitude: 51.3337819, longitude: 20.9727908 },
  // Godziny jak w wizytówce Google (sprawdzone 2026-12-14)
  godziny: [
    { dni: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], od: "09:00", do: "20:00" },
    { dni: ["Sunday"], od: "10:00", do: "19:00" },
  ],
  ocenaGoogle: "4,9",
  opis: "Szybki i szczelny montaż okien i drzwi w Radomiu i w promieniu do 100 km. Własna ekipa montażowa i magazyn pod Radomiem, ciepły montaż, darmowy pomiar i wycena.",
};

// Podstrony usług – jedno źródło dla menu, stopki, mapy witryny i linków między stronami.
export const USLUGI = [
  {
    sciezka: "/montaz-drzwi-radom",
    nazwa: "Montaż drzwi Radom",
    krotko: "Wymiana drzwi wejściowych, zewnętrznych i wewnętrznych z montażem.",
  },
  {
    sciezka: "/drzwi-do-mieszkania",
    nazwa: "Drzwi do mieszkania w bloku",
    krotko: "Wymiana drzwi wejściowych do mieszkania – cisza i ciepło od klatki schodowej.",
  },
  {
    sciezka: "/drzwi-zewnetrzne",
    nazwa: "Drzwi zewnętrzne do domu",
    krotko: "Ciepły montaż drzwi wejściowych w domu jednorodzinnym i w stanie surowym.",
  },
  {
    sciezka: "/drzwi-wewnetrzne",
    nazwa: "Drzwi wewnętrzne z montażem",
    krotko: "Drzwi pokojowe z montażem, także tam, gdzie trzeba poszerzyć otwór.",
  },
  {
    sciezka: "/montaz-okien-radom",
    nazwa: "Montaż okien Radom",
    krotko: "Okna PCV, aluminiowe i drewniane z ciepłym montażem warstwowym.",
  },
  {
    sciezka: "/regulacja-okien-i-drzwi",
    nazwa: "Regulacja okien i drzwi",
    krotko: "Serwis stolarki: opadające skrzydło, wiejące uszczelki, ciężko chodząca klamka.",
  },
] as const;

// Miejscowości w zasięgu (do 100 km od Radomia) – lista na podstronach i w danych strukturalnych.
export const MIEJSCOWOSCI = [
  "Radom",
  "Szydłowiec",
  "Przysucha",
  "Skarżysko-Kamienna",
  "Kozienice",
  "Zwoleń",
  "Pionki",
  "Iłża",
  "Białobrzegi",
  "Starachowice",
  "Końskie",
  "Lipsko",
  "Grójec",
  "Warka",
  "Opoczno",
  "Kielce",
  "Orońsko",
  "Jedlińsk",
  "Skaryszew",
  "Wierzbica",
  "Jastrzębia",
  "Gózd",
  "Wolanów",
  "Gowarczów",
] as const;
