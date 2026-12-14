import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ChevronDown, MapPin, Check } from "lucide-react";
import { FIRMA, MIEJSCOWOSCI, USLUGI } from "@/lib/site";
import { OPINIE } from "@/lib/opinie";

/* Wspólne klocki podstron usług. Styl jak na stronie głównej: jasne tło, białe karty, czerwone akcenty. */

type Punkt = { tytul: string; opis: string };

export function Sekcja({
  id,
  tytul,
  wstep,
  tlo = "jasne",
  waska = false,
  children,
}: {
  id?: string;
  tytul: string;
  wstep?: string;
  tlo?: "jasne" | "kremowe" | "biale";
  waska?: boolean;
  children: React.ReactNode;
}) {
  const tla = { jasne: "bg-background", kremowe: "bg-background-alt", biale: "bg-white" };
  return (
    <section id={id} className={`${tla[tlo]} py-16 md:py-24`}>
      <div className={`${waska ? "max-w-4xl" : "max-w-6xl"} mx-auto px-4 sm:px-6 lg:px-8`}>
        <h2 className="font-heading font-bold text-3xl md:text-4xl text-slate-900 tracking-tight mb-4">{tytul}</h2>
        {wstep ? (
          <p className="text-slate-700 text-lg leading-relaxed mb-10 max-w-3xl">{wstep}</p>
        ) : (
          <div className="mb-8" />
        )}
        {children}
      </div>
    </section>
  );
}

export function Tekst({ akapity }: { akapity: string[] }) {
  return (
    <div className="space-y-5 text-slate-700 text-lg leading-relaxed max-w-3xl">
      {akapity.map((a) => (
        <p key={a.slice(0, 40)}>{a}</p>
      ))}
    </div>
  );
}

export function Karty({
  elementy,
  kolumny = 2,
}: {
  elementy: (Punkt & { href?: string; link?: string })[];
  kolumny?: 2 | 3;
}) {
  return (
    <ul className={`grid grid-cols-1 gap-6 ${kolumny === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {elementy.map((e) => (
        <li key={e.tytul} className="bg-white rounded-2xl p-6 md:p-8 border border-slate-100 shadow-sm flex flex-col">
          <h3 className="font-heading font-semibold text-xl text-slate-900 mb-3">{e.tytul}</h3>
          <p className="text-slate-600 leading-relaxed flex-grow">{e.opis}</p>
          {e.href && (
            <Link
              href={e.href}
              className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:text-primary-hover transition-colors"
            >
              {e.link ?? "Więcej"}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Lista({ punkty }: { punkty: Punkt[] }) {
  return (
    <ul className="space-y-4">
      {punkty.map((p) => (
        <li key={p.tytul} className="flex items-start gap-4 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-semibold text-slate-900 mb-1">{p.tytul}</h3>
            <p className="text-slate-600 leading-relaxed">{p.opis}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Kroki({ kroki }: { kroki: Punkt[] }) {
  return (
    <ol className="space-y-4">
      {kroki.map((k, i) => (
        <li key={k.tytul} className="flex gap-5 items-start bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <span className="w-9 h-9 rounded-full bg-primary text-white font-heading font-bold flex items-center justify-center shrink-0">
            {i + 1}
          </span>
          <div>
            <h3 className="font-semibold text-slate-900 mb-1">{k.tytul}</h3>
            <p className="text-slate-600 leading-relaxed">{k.opis}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export type Pytanie = { q: string; a: string };

export function Pytania({ pytania }: { pytania: Pytanie[] }) {
  return (
    <div className="space-y-4">
      {pytania.map((p) => (
        <details
          key={p.q}
          className="group bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex items-center justify-between cursor-pointer p-6 font-heading font-semibold text-lg text-slate-900 hover:text-primary transition-colors">
            <h3 className="pr-6">{p.q}</h3>
            <span className="shrink-0 transition duration-300 group-open:-rotate-180 bg-slate-50 text-primary p-2 rounded-full">
              <ChevronDown className="w-5 h-5" aria-hidden="true" />
            </span>
          </summary>
          <div className="px-6 pb-6 text-slate-700 leading-relaxed">
            <div className="h-px w-full bg-slate-100 mb-5" />
            {p.a}
          </div>
        </details>
      ))}
    </div>
  );
}

export function Zdjecia({
  zdjecia,
  kolumny = 3,
}: {
  zdjecia: readonly { src: string; alt: string }[];
  kolumny?: 1 | 2 | 3;
}) {
  const siatka = { 1: "grid-cols-1", 2: "grid-cols-1 sm:grid-cols-2", 3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" };
  return (
    <ul className={`grid gap-6 ${siatka[kolumny]}`}>
      {zdjecia.map((z) => (
        <li key={z.src}>
          <figure className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm h-full">
            <div className="relative aspect-[3/4]">
              <Image
                src={z.src}
                alt={z.alt}
                fill
                sizes={kolumny === 3 ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" : "(max-width: 640px) 100vw, 50vw"}
                className="object-cover"
              />
            </div>
            <figcaption className="p-4 text-sm text-slate-600 leading-relaxed">{z.alt}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function Opinie({ autorzy, kolumny = 2 }: { autorzy?: string[]; kolumny?: 1 | 2 }) {
  const lista = autorzy ? OPINIE.filter((o) => autorzy.includes(o.autor)) : OPINIE;
  return (
    <div>
      <p className="text-slate-700 text-lg mb-8">
        Średnia ocena <strong>{FIRMA.ocenaGoogle} / 5</strong> w ponad 60 opiniach w Google. Kilka z nich:
      </p>
      <ul className={`grid gap-6 ${kolumny === 2 ? "md:grid-cols-2" : ""}`}>
        {lista.map((o) => (
          <li key={o.autor} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <figure>
              <p className="text-amber-500 mb-3" aria-label="Ocena 5 na 5">
                ★★★★★
              </p>
              <blockquote className="text-slate-700 leading-relaxed">„{o.tekst}”</blockquote>
              <figcaption className="mt-4 text-sm text-slate-600">
                {o.autor}, opinia w Google, <time dateTime={o.data}>{o.data.split("-").reverse().join(".")}</time>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
        <a href={FIRMA.opinieGoogle} target="_blank" rel="noopener noreferrer" className="text-primary underline">
          Zobacz wszystkie opinie w Google
        </a>
        <a href={FIRMA.napiszOpinie} target="_blank" rel="noopener noreferrer" className="text-primary underline">
          Montowaliśmy u Ciebie? Napisz opinię
        </a>
      </p>
    </div>
  );
}

export function Obszar({ wstep, pomiar = true }: { wstep: string; pomiar?: boolean }) {
  return (
    <div>
      <p className="text-slate-700 text-lg leading-relaxed mb-6 max-w-3xl">{wstep}</p>
      <ul className="flex flex-wrap gap-2">
        {MIEJSCOWOSCI.map((m) => (
          <li
            key={m}
            className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-full px-3 py-1.5 text-sm text-slate-700"
          >
            <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            {m}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-slate-700">
        {pomiar && "Dojazd i pomiar w promieniu do 100 km od Radomia są bezpłatne. "}
        Nie ma Twojej miejscowości na liście? Zadzwoń – jeśli jest w tym promieniu, przyjedziemy.
      </p>
    </div>
  );
}

export function Promocja() {
  const punkty = [
    ["Kompletne drzwi", "Skrzydło, ościeżnica, klamki i zamki – nic nie dokupujesz osobno."],
    ["Montaż z demontażem", "Wyjmujemy stare drzwi, osadzamy nowe i dbamy, żeby nigdzie nie wiało."],
    ["Darmowy dojazd i pomiar", "Do 100 km od Radomia. Cenę potwierdzamy przed startem prac."],
    ["Nawet następnego dnia", "Te modele mamy w magazynie pod Radomiem – nie czekasz tygodniami."],
  ];
  return (
    <section className="bg-background-alt py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] rounded-3xl border border-primary/30 p-8 md:p-12 shadow-[0_0_40px_rgba(220,38,38,0.12)]">
          <p className="text-red-400 font-bold uppercase tracking-wider text-sm mb-3">Stała promocja</p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4 leading-tight">
            Solidne drzwi wejściowe z montażem za <span className="text-red-400">2200 zł</span>
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-3xl">
            Najchętniej wybierane modele drzwi wejściowych sprowadziliśmy do magazynu w Guzowie pod Radomiem. Cena
            obejmuje drzwi i całą robotę – nie dopłacasz za dojazd ani dodatkowe uszczelnienia.
          </p>
          <ul className="grid gap-5 md:grid-cols-2 mb-10">
            {punkty.map(([t, o]) => (
              <li key={t} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-white block mb-0.5">{t}</span>
                  <span className="text-slate-300 text-sm leading-relaxed">{o}</span>
                </div>
              </li>
            ))}
          </ul>
          <Link
            href="#kontakt"
            className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white font-semibold py-4 px-8 rounded-xl transition-colors"
          >
            Umów darmowy pomiar i zarezerwuj drzwi
          </Link>
        </div>
      </div>
    </section>
  );
}

export function InneUslugi({ biezaca }: { biezaca: string }) {
  const inne = USLUGI.filter((u) => u.sciezka !== biezaca);
  return (
    <section className="bg-background-alt py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading font-bold text-2xl md:text-3xl text-slate-900 mb-8">Zobacz też</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {inne.map((u) => (
            <li key={u.sciezka}>
              <Link
                href={u.sciezka}
                className="block h-full bg-white rounded-xl border border-slate-100 p-5 shadow-sm hover:border-primary/40 hover:shadow-md transition"
              >
                <span className="font-semibold text-slate-900">{u.nazwa}</span>
                <span className="block mt-1 text-sm text-slate-600">{u.krotko}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
