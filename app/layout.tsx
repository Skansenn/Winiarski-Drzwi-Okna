import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import FloatingContact from "../components/FloatingContact";
import { SITE_URL } from "@/lib/site";
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: "Montaż drzwi i okien Radom | Drzwi z montażem 2200 zł",
  description: "Wymiana drzwi i okien w Radomiu i do 100 km. Drzwi wejściowe z montażem za 2200 zł, ciepły montaż, darmowy pomiar. Opinie Google 4,9/5. Tel. 604 257 107.",
  keywords: ["montaż okien", "montaż drzwi", "wymiana okien", "wymiana drzwi", "szczelny montaż", "Radom", "stolarka otworowa", "okna Radom", "drzwi Radom", "ciepły montaż"],
  authors: [{ name: "Winiarski Drzwi Okna" }],
  creator: "Winiarski Drzwi Okna",
  publisher: "Winiarski Drzwi Okna",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: SITE_URL,
    title: "Montaż drzwi i okien Radom | Drzwi z montażem 2200 zł",
    description: "Wymiana drzwi i okien w Radomiu i do 100 km. Drzwi wejściowe z montażem za 2200 zł, ciepły montaż, darmowy pomiar. Opinie Google 4,9/5. Tel. 604 257 107.",
    siteName: "Winiarski Drzwi Okna",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Winiarski Drzwi Okna – montaż drzwi i okien, Radom i okolice",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Montaż drzwi i okien Radom | Drzwi z montażem 2200 zł",
    description: "Wymiana drzwi i okien w Radomiu i do 100 km. Drzwi wejściowe z montażem za 2200 zł, ciepły montaż, darmowy pomiar. Opinie Google 4,9/5. Tel. 604 257 107.",
    images: ["/og.jpg"],
    creator: "@winiarski_montaz",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <head>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-WJQPRQFV');
          `}
        </Script>
      </head>
      <body className={`${inter.variable} ${poppins.variable} font-sans`}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WJQPRQFV"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {children}
        <FloatingContact />
      </body>
    </html>
  );
}
