import { describe, expect, test } from "bun:test";

import { auditExport } from "@/lib/export-audit";

const html = [
  {
    path: "index.html",
    content: "<html><head></head><body><h1>Halo</h1></body></html>",
  },
];

const robots = "User-Agent: *\nAllow: /\n";

describe("auditExport", () => {
  test("accepts an indexable export with a sitemap", () => {
    expect(auditExport({ html, robots, sitemapExists: true })).toEqual([]);
  });

  test("rejects noindex on the landing page", () => {
    const errors = auditExport({
      html: [
        {
          path: "index.html",
          content:
            '<html><head><meta name="robots" content="noindex"></head></html>',
        },
      ],
      robots,
      sitemapExists: true,
    });

    expect(errors).toContain("index.html: meta robots noindex tidak boleh ada");
  });

  test("allows noindex on 404 pages", () => {
    const errors = auditExport({
      html: [
        {
          path: "404.html",
          content:
            '<html><head><meta name="robots" content="noindex"></head></html>',
        },
      ],
      robots,
      sitemapExists: true,
    });

    expect(errors).toEqual([]);
  });

  test("requires a sitemap", () => {
    const errors = auditExport({
      html,
      robots,
      sitemapExists: false,
    });

    expect(errors).toContain("out/sitemap.xml harus ada");
  });

  test("rejects a disallow-all robots file", () => {
    const errors = auditExport({
      html,
      robots: "User-Agent: *\nDisallow: /\n",
      sitemapExists: true,
    });

    expect(errors).toContain("robots.txt harus memuat Allow: /");
    expect(errors).toContain("robots.txt tidak boleh memuat Disallow: /");
  });

  test("rejects removed routes and hidden first-paint content", () => {
    const errors = auditExport({
      html: [
        {
          path: "berita/example/index.html",
          content:
            '<html><head></head><body><a href="/kegiatan">Lama</a><h1 style="opacity:0">Judul</h1></body></html>',
        },
      ],
      robots,
      sitemapExists: true,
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
      sitemapExists: true,
      removedRouteDirs: ["berita", "spiritualitas"],
    });

    expect(errors).toContain("out/berita/ tidak boleh ada");
    expect(errors).toContain("out/spiritualitas/ tidak boleh ada");
  });
});
