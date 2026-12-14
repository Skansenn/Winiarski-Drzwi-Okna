import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, Check, ChevronRight } from "lucide-react";
import { FIRMA } from "@/lib/site";

export type Okruszek = { nazwa: string; href: string };

// Ciemny nagłówek podstrony usługi – w stylu nagłówka strony głównej, ale niższy.
export default function Naglowek({
  okruszki,
  nadtytul,
  tytul,
  wstep,
  plakietki,
  obraz,
}: {
  okruszki: Okruszek[];
  nadtytul: string;
  tytul: string;
  wstep: string;
  plakietki: string[];
  obraz?: { src: string; alt: string };
}) {
  return (
    <section className="relative bg-[#0A0A0A] overflow-hidden">
      {obraz && (
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src={obraz.src}
            alt={obraz.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]/40" />
        </div>
      )}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <nav aria-label="Okruszki" className="mb-8 text-sm text-slate-400">
          <ol className="flex flex-wrap items-center gap-1.5">
            {okruszki.map((o, i) => (
              <li key={o.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />}
                {i < okruszki.length - 1 ? (
                  <Link href={o.href} className="hover:text-white transition-colors">
                    {o.nazwa}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-slate-300">
                    {o.nazwa}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-px bg-primary" />
            <span className="text-red-400 font-bold tracking-widest text-xs sm:text-sm uppercase">{nadtytul}</span>
          </div>
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight mb-6">
            {tytul}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 font-light leading-relaxed mb-8">{wstep}</p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <Link
              href="#kontakt"
              className="group inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.5)]"
            >
              Umów darmowy pomiar
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
            <a
              href={`tel:${FIRMA.telefon}`}
              className="inline-flex items-center justify-center gap-3 border border-[#444] hover:border-slate-300 text-white font-semibold py-4 px-8 rounded-xl transition-colors"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              Zadzwoń: {FIRMA.telefonCzytelny}
            </a>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {plakietki.map((p) => (
              <li key={p} className="flex items-center gap-2 text-slate-200">
                <Check className="w-5 h-5 text-red-400 shrink-0" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
