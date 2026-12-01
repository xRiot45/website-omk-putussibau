import { describe, expect, test } from "bun:test";

import { auditExport } from "@/lib/export-audit";

const html = [
  {
    path: "index.html",
    content:
      '<html><head><meta name="robots" content="noindex, nofollow"></head><body><h1>Halo</h1></body></html>',
  },
];

const robots = "User-Agent: *\nDisallow: /\n";

describe("auditExport", () => {
  test("accepts a noindex export with robots disallow", () => {
    expect(auditExport({ html, robots, sitemapExists: false })).toEqual([]);
  });

  test("rejects an HTML page without noindex", () => {
    const errors = auditExport({
      html: [{ path: "index.html", content: "<html></html>" }],
      robots,
      sitemapExists: false,
    });

    expect(errors).toContain("index.html: meta robots noindex tidak ditemukan");
  });

  test("rejects a sitemap and a permissive robots file", () => {
    const errors = auditExport({
      html,
      robots:
        "User-Agent: *\nAllow: /\nSitemap: https://example.org/sitemap.xml",
      sitemapExists: true,
    });

    expect(errors).toContain("out/sitemap.xml tidak boleh ada");
    expect(errors).toContain("robots.txt harus memuat Disallow: /");
    expect(errors).toContain("robots.txt tidak boleh memuat Sitemap");
  });

  test("rejects removed routes and hidden first-paint content", () => {
    const errors = auditExport({
      html: [
        {
          path: "berita/example/index.html",
          content:
            '<html><head><meta name="robots" content="noindex"></head><body><a href="/kegiatan">Lama</a><h1 style="opacity:0">Judul</h1></body></html>',
        },
      ],
      robots,
      sitemapExists: false,
    });

    expect(errors).toContain(
      "berita/example/index.html: tautan route lama /kegiatan",
    );
    expect(errors).toContain(
      "berita/example/index.html: konten first paint disembunyikan opacity 0",
    );
  });

  test("rejects removed route directories", () => {
    const errors = auditExport({
      html,
      robots,
      sitemapExists: false,
      removedRouteDirs: ["berita", "spiritualitas"],
    });

    expect(errors).toContain("out/berita/ tidak boleh ada");
    expect(errors).toContain("out/spiritualitas/ tidak boleh ada");
  });
});
