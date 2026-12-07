import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/polityka-prywatnosci`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
