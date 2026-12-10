import Image from "next/image";

// Opisy (alt) mówią Google i AI, co jest na zdjęciu – zamiast „Realizacja montażu 1, 2, 3…”
const images = [
  { src: "/realizacje/20230831_174128.jpg", alt: "Zamontowane drzwi wejściowe do mieszkania w bloku w kolorze szarego drewna" },
  { src: "/realizacje/20240605_145248.jpg", alt: "Drzwi do mieszkania w bloku w okleinie jasnego drewna ze wzorem w jodełkę i czarną ościeżnicą" },
  { src: "/realizacje/20250306_125047.jpg", alt: "Drzwi wejściowe w kolorze ciemnego orzecha z ozdobnymi srebrnymi listwami" },
  { src: "/realizacje/20250317_134347.jpg", alt: "Grafitowe drzwi wejściowe do mieszkania z pionowymi srebrnymi listwami" },
  { src: "/realizacje/20250317_151844.jpg", alt: "Drzwi wejściowe w okleinie ciemnego drewna zamontowane na klatce schodowej" },
  { src: "/realizacje/20250829_154230.jpg", alt: "Drzwi do mieszkania w okleinie jasnego dębu z frezowanym wzorem w pionowe pasy" },
  { src: "/realizacje/20251205_111436.jpg", alt: "Drzwi wewnętrzne pokojowe w kolorze jasnego dębu z przeszkleniami w przedpokoju" },
  { src: "/realizacje/IMG_20251016_183448.jpg", alt: "Drzwi zewnętrzne do domu w kolorze złotego dębu z wąskim pionowym przeszkleniem" },
  { src: "/realizacje/IMG_20251016_183511.jpg", alt: "Płycinowe drzwi zewnętrzne w kolorze orzecha w drewnianym domu" },
];

export default function Gallery() {
  return (
    <section id="realizacje" className="py-24 bg-background border-t border-border/40">
      <div className="container px-4 md:px-6 mx-auto max-w-7xl">
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
            Galeria
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Nasze Ostatnie Realizacje
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Zobacz przykłady naszych profesjonalnych montaży. Dbamy o każdy detal,
            od odpowiedniego uszczelnienia po idealne wykończenie.
          </p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map(({ src, alt }, index) => (
            <div
              key={index}
              className="break-inside-avoid relative rounded-2xl overflow-hidden group border border-border/50 bg-muted/20"
            >
              <Image
                src={src}
                alt={alt}
                width={800}
                height={600}
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
