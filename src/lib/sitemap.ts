import type { MetadataRoute } from "next";

import { NEWS_ARTICLES } from "@/content/news";
import { getPublishedNews } from "@/lib/content";
import { getSiteUrl } from "@/lib/site";

export const STATIC_PATHS = [
  "/",
  "/tentang-kami/",
  "/kegiatan/",
  "/berita/",
  "/galeri/",
  "/spiritualitas/",
  "/kontak/",
] as const;

export function buildSitemap(
  siteUrl: string = getSiteUrl(),
): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));

  const articleEntries: MetadataRoute.Sitemap = getPublishedNews(
    NEWS_ARTICLES,
  ).map((article) => ({
    url: new URL(`/berita/${article.slug}/`, siteUrl).toString(),
    lastModified: article.date,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...articleEntries];
}

export function buildRobots(
  siteUrl: string = getSiteUrl(),
): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: new URL("/sitemap.xml", siteUrl).toString(),
  };
}
