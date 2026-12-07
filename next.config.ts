import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // Produkcyjny adres Vercela nie powinien konkurować z domeną w Google.
        source: "/:path*",
        has: [{ type: "host", value: "winiarski-drzwi-okna.vercel.app" }],
        destination: "https://www.winiarskidrzwiokna.pl/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
