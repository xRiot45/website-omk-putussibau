import { describe, expect, test } from "bun:test";

import { buildRobots, buildSitemap, STATIC_PATHS } from "@/lib/sitemap";

const siteUrl = "https://omk.example.org";

describe("buildSitemap", () => {
  test("includes static routes and published news", () => {
    const sitemap = buildSitemap(siteUrl);
    const urls = sitemap.map((entry) => entry.url);

    expect(sitemap.length).toBeGreaterThanOrEqual(STATIC_PATHS.length);
    expect(urls).toContain(`${siteUrl}/`);
    expect(urls).toContain(`${siteUrl}/berita/`);
    expect(urls).toContain(
      `${siteUrl}/berita/website-komunitas-sedang-disiapkan/`,
    );
  });

  test("does not include drafts or the 404 page", () => {
    const urls = buildSitemap(siteUrl).map((entry) => entry.url);

    expect(urls.some((url) => url.includes("draf"))).toBe(false);
    expect(urls.some((url) => url.includes("404"))).toBe(false);
  });
});

describe("buildRobots", () => {
  test("allows crawling and points to the sitemap", () => {
    expect(buildRobots(siteUrl)).toMatchObject({
      rules: { userAgent: "*", allow: "/" },
      sitemap: `${siteUrl}/sitemap.xml`,
    });
  });
});
