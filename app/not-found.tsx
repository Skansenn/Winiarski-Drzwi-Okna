import Link from "next/link";
import { Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FIRMA, USLUGI } from "@/lib/site";

// Strona dla nieistniejących adresów (status 404, Next.js sam dodaje noindex).
export default function NieZnaleziono() {
  return (
    <div className="flex flex-col min-h-screen">
      <title>Nie znaleziono strony (404) | Winiarski Drzwi Okna</title>
      <Navbar />
      <main className="flex-grow bg-background py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-primary font-bold tracking-widest text-sm uppercase mb-4">Błąd 404</p>
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-slate-900 tracking-tight mb-6">
            Nie znaleźliśmy tej strony
          </h1>
          <p className="text-slate-600 text-lg leading-relaxed mb-10">
            Adres mógł się zmienić albo zawiera literówkę. Wróć na stronę główną lub wybierz usługę poniżej. Wolisz
            porozmawiać? Zadzwoń – doradzimy przez telefon.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <Link
              href="/"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white font-semibold py-4 px-8 rounded-xl transition-colors"
            >
              Strona główna
            </Link>
            <a
              href={`tel:${FIRMA.telefon}`}
              className="inline-flex items-center justify-center gap-3 bg-white border border-slate-200 hover:border-slate-400 text-slate-900 font-semibold py-4 px-8 rounded-xl transition-colors"
            >
              <Phone className="w-5 h-5 text-primary" aria-hidden="true" />
              Zadzwoń: {FIRMA.telefonCzytelny}
            </a>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 text-left">
            {USLUGI.map((u) => (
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
      </main>
      <Footer />
    </div>
  );
}
