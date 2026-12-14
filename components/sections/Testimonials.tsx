'use client';
import { useEffect, useRef, useState } from 'react';
import { FIRMA } from '@/lib/site';
import { OPINIE } from '@/lib/opinie';

// Opinie z wizytówki Google wpisane w HTML (dla robotów AI bez JavaScriptu) – lista w lib/opinie.ts

// Trustindex dokleja do <head> własne dane strukturalne typu „Product” z oceną firmy
// (po angielsku, 41 opinii zamiast 61 z Google). Ocen własnej firmy w danych strukturalnych
// Google nie dopuszcza, więc je usuwamy – sam widżet z opiniami działa dalej.
let blokadaSnippetu: MutationObserver | null = null;
function zablokujSnippetTrustindex() {
  const usun = () =>
    document.head
      .querySelectorAll('script[type="application/ld+json"][data-trustindex]')
      .forEach((s) => s.remove());
  usun();
  if (blokadaSnippetu) return;
  blokadaSnippetu = new MutationObserver(usun);
  blokadaSnippetu.observe(document.head, { childList: true });
}

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [widgetGotowy, setWidgetGotowy] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    zablokujSnippetTrustindex();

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

        <p className="text-center mt-8">
          <a href={FIRMA.napiszOpinie} target="_blank" rel="noopener noreferrer" className="text-primary underline">
            Montowaliśmy u Ciebie? Napisz opinię w Google
          </a>
        </p>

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
