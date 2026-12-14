import type { MetadataRoute } from "next";
import { SITE_URL, USLUGI } from "@/lib/site";

// Data ostatniej większej zmiany treści podstron usług
const PODSTRONY_ZMIANA = new Date("2026-12-14");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...USLUGI.map((u) => ({
      url: `${SITE_URL}${u.sciezka}`,
      lastModified: PODSTRONY_ZMIANA,
      changeFrequency: "monthly" as const,
      priority: u.sciezka === "/montaz-drzwi-radom" ? 0.9 : 0.8,
    })),
    {
      url: `${SITE_URL}/polityka-prywatnosci`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
