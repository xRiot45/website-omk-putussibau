import type { MetadataRoute } from "next";

export function buildSitemap(siteUrl: string): MetadataRoute.Sitemap {
  return [
    {
      url: new URL("/", siteUrl).toString(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
