'use client';
import { useEffect, useRef, useState } from 'react';
import { FIRMA } from '@/lib/site';

/*
 * Kilka prawdziwych opinii z wizytówki Google, wpisanych na stałe w kod strony.
 * Widżet Trustindex wczytuje się skryptem, więc roboty AI (ChatGPT, Perplexity, Claude),
 * które nie uruchamiają JavaScriptu, nie widzą opinii. Ta lista jest w HTML od razu;
 * gdy widżet się pojawi, lista się chowa (w widżecie są te same opinie).
 */
const OPINIE = [
  {
    autor: 'Mariusz J.',
    data: '2026-12-05',
    tekst:
      'Jestem bardzo zadowolony z usługi Pana Andrzeja Winiarskiego, monterzy wykonali swoją robotę na 6+. Pan Marek i Pan Rafał pokazali swoją fachowość. Bez tłumaczenia i pokazywania, jak ma co wyglądać, sami doradzili, jak najlepiej zrobić. Z czystym sercem polecam tę firmę.',
  },
  {
    autor: 'Aldona S.',
    data: '2026-11-27',
    tekst:
      'Jestem w szoku, że tak można pięknie zamontować drzwi pokojowe. Poprzednia firma nie chciała się tego podjąć, ponieważ trzeba było powiększać otwory. Polecam montażystów Pana Rafała i Pana Marka i oczywiście firmę Mat-Bud Pana Andrzeja Winiarskiego.',
  },
  {
    autor: 'Iwona B.',
    data: '2026-11-10',
    tekst:
      'Profesjonalna obsługa, bardzo dobry i szybki montaż. Panowie wszystko dokładnie zamontowali, posprzątali i wyregulowali. Firma godna polecenia.',
  },
  {
    autor: 'Kasia R.',
    data: '2026-11-07',
    tekst: 'Rzetelna firma! Szybka realizacja zamówienia i szybki montaż! Polecam z całego serca!',
  },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [widgetGotowy, setWidgetGotowy] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Only inject if the script hasn't been added yet
    if (!container.querySelector('script')) {
      const script = document.createElement('script');
      script.src = 'https://cdn.trustindex.io/loader.js?e38e64378f017052de2637b8657';
      script.async = true;
      script.defer = true;
      container.appendChild(script);
    }

    // Gdy widżet Trustindex się pojawi, chowamy listę opinii zapisaną w HTML
    const sprawdz = () => {
      if (container.querySelector('.ti-widget')) {
        setWidgetGotowy(true);
        return true;
      }
      return false;
    };
    if (sprawdz()) return;
    const observer = new MutationObserver(() => {
      if (sprawdz()) observer.disconnect();
    });
    observer.observe(container, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-background-alt py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-slate-900 mb-6 tracking-tight">
            Co mówią o nas sąsiedzi z <span className="text-primary">Radomia i okolic?</span>
          </h2>
          <p className="text-slate-600 text-lg font-light leading-relaxed">
            Nie ma lepszego dowodu na dobrą robotę niż opinie ludzi, u których już montowaliśmy okna lub drzwi. Oto kilka słów od naszych klientów:
          </p>
        </div>

        {/* Trustindex Widget Container */}
        <div ref={containerRef} className={`w-full flex justify-center ${widgetGotowy ? 'min-h-[300px]' : ''}`}>
          {/* Script will be injected here on the client side */}
        </div>

        {!widgetGotowy && (
          <div>
            <p className="text-center text-slate-700 mb-8">
              Średnia ocena <strong>4,9 / 5</strong> w opiniach Google.
            </p>
            <ul className="grid gap-6 md:grid-cols-2 text-left">
              {OPINIE.map((o) => (
                <li key={o.autor} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                  <figure>
                    <p className="text-amber-500 mb-3" aria-label="Ocena 5 na 5">★★★★★</p>
                    <blockquote className="text-slate-700 leading-relaxed">„{o.tekst}”</blockquote>
                    <figcaption className="mt-4 text-sm text-slate-500">
                      {o.autor}, opinia w Google, <time dateTime={o.data}>{o.data.split('-').reverse().join('.')}</time>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
            <p className="text-center mt-8">
              <a href={FIRMA.opinieGoogle} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                Zobacz wszystkie opinie w Google
              </a>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
