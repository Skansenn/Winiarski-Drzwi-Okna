import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Zdjęcia w lżejszych formatach (AVIF/WebP); gotowe wersje trzymane tydzień w pamięci podręcznej */
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 604800 },
  async redirects() {
    return [
      // Stary link ze stopki
      { source: "/polityka", destination: "/polityka-prywatnosci", permanent: true },
      {
        // Produkcyjny adres Vercela nie powinien konkurować z domeną w Google.
        source: "/:path*",
        has: [{ type: "host", value: "winiarski-drzwi-okna.vercel.app" }],
        destination: "https://www.winiarskidrzwiokna.pl/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        /* Podstawowe nagłówki bezpieczeństwa */
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
      {
        /* Wersje podglądowe (*.vercel.app) nie mogą trafić do Google */
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
