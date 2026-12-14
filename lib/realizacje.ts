// Zdjęcia z montaży (public/realizacje). Opisy (alt) mówią Google i AI, co jest na zdjęciu.
// „rodzaj” pozwala pokazać na podstronach tylko pasujące zdjęcia.
export const REALIZACJE = [
  { src: "/realizacje/20230831_174128.jpg", rodzaj: "blok", alt: "Zamontowane drzwi wejściowe do mieszkania w bloku w kolorze szarego drewna" },
  { src: "/realizacje/20240605_145248.jpg", rodzaj: "blok", alt: "Drzwi do mieszkania w bloku w okleinie jasnego drewna ze wzorem w jodełkę i czarną ościeżnicą" },
  { src: "/realizacje/20250306_125047.jpg", rodzaj: "wejsciowe", alt: "Drzwi wejściowe w kolorze ciemnego orzecha z ozdobnymi srebrnymi listwami" },
  { src: "/realizacje/20250317_134347.jpg", rodzaj: "blok", alt: "Grafitowe drzwi wejściowe do mieszkania z pionowymi srebrnymi listwami" },
  { src: "/realizacje/20250317_151844.jpg", rodzaj: "blok", alt: "Drzwi wejściowe w okleinie ciemnego drewna zamontowane na klatce schodowej" },
  { src: "/realizacje/20250829_154230.jpg", rodzaj: "blok", alt: "Drzwi do mieszkania w okleinie jasnego dębu z frezowanym wzorem w pionowe pasy" },
  { src: "/realizacje/20251205_111436.jpg", rodzaj: "wewnetrzne", alt: "Drzwi wewnętrzne pokojowe w kolorze jasnego dębu z przeszkleniami w przedpokoju" },
  { src: "/realizacje/IMG_20251016_183448.jpg", rodzaj: "zewnetrzne", alt: "Drzwi zewnętrzne do domu w kolorze złotego dębu z wąskim pionowym przeszkleniem" },
  { src: "/realizacje/IMG_20251016_183511.jpg", rodzaj: "zewnetrzne", alt: "Płycinowe drzwi zewnętrzne w kolorze orzecha w drewnianym domu" },
] as const;

export type RodzajZdjecia = (typeof REALIZACJE)[number]["rodzaj"];

export function zdjecia(...rodzaje: RodzajZdjecia[]) {
  return REALIZACJE.filter((z) => rodzaje.includes(z.rodzaj));
}
