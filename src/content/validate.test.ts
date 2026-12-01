import { describe, expect, test } from "bun:test";

import type { Activity, NewsArticle } from "@/content/types";
import { validateActivities, validateNewsArticles } from "@/content/validate";

function news(overrides: Partial<NewsArticle> = {}): NewsArticle {
  return {
    title: "Judul",
    slug: "judul",
    date: "2026-12-01",
    category: "Pengumuman",
    excerpt: "Ringkasan",
    author: "Penulis",
    published: true,
    body: [{ type: "paragraph", text: "Isi." }],
    ...overrides,
  };
}

function activity(overrides: Partial<Activity> = {}): Activity {
  return {
    title: "Kegiatan",
    category: "Spiritualitas",
    excerpt: "Ringkasan",
    published: true,
    ...overrides,
  };
}

describe("validateNewsArticles", () => {
  test("accepts valid published article", () => {
    expect(validateNewsArticles([news()])).toEqual([]);
  });

  test("rejects duplicate slug", () => {
    const errors = validateNewsArticles([news(), news({ title: "Lain" })]);
    expect(errors.some((error) => error.includes("slug"))).toBe(true);
  });

  test("rejects invalid calendar date", () => {
    const errors = validateNewsArticles([news({ date: "2026-02-30" })]);
    expect(errors.some((error) => error.includes("tanggal"))).toBe(true);
  });

  test("rejects unknown category", () => {
    const errors = validateNewsArticles([
      news({ category: "Lain" as NewsArticle["category"] }),
    ]);
    expect(errors.some((error) => error.includes("kategori"))).toBe(true);
  });

  test("rejects empty body", () => {
    const errors = validateNewsArticles([news({ body: [] })]);
    expect(errors.some((error) => error.includes("body"))).toBe(true);
  });

  test("rejects missing cover file", () => {
    const errors = validateNewsArticles(
      [
        news({
          cover: {
            src: "/images/tidak-ada.jpg",
            alt: "Foto",
            width: 100,
            height: 100,
          },
        }),
      ],
      { assetExists: () => false },
    );
    expect(errors.some((error) => error.includes("cover"))).toBe(true);
  });

  test("rejects missing body image file", () => {
    const errors = validateNewsArticles(
      [
        news({
          body: [
            {
              type: "image",
              src: "/images/tidak-ada.jpg",
              alt: "Foto",
              width: 100,
              height: 100,
            },
          ],
        }),
      ],
      { assetExists: () => false },
    );
    expect(errors.some((error) => error.includes("gambar"))).toBe(true);
  });

  test("rejects body image without a leading slash", () => {
    const errors = validateNewsArticles([
      news({
        body: [
          {
            type: "image",
            src: "images/foto.jpg",
            alt: "Foto",
            width: 100,
            height: 100,
          },
        ],
      }),
    ]);
    expect(errors.some((error) => error.includes("gambar"))).toBe(true);
  });

  test("rejects an empty list item", () => {
    const errors = validateNewsArticles([
      news({ body: [{ type: "list", items: ["Isi", "  "] }] }),
    ]);
    expect(errors.some((error) => error.includes("daftar"))).toBe(true);
  });

  test("allows one published featured plus one draft featured", () => {
    const errors = validateNewsArticles([
      news({ featured: true }),
      news({ slug: "draf", featured: true, published: false }),
    ]);
    expect(errors).toEqual([]);
  });

  test("rejects more than one featured article", () => {
    const errors = validateNewsArticles([
      news({ featured: true }),
      news({ slug: "kedua", featured: true }),
    ]);
    expect(errors.some((error) => error.includes("featured"))).toBe(true);
  });
});

describe("validateActivities", () => {
  test("accepts valid activity", () => {
    expect(validateActivities([activity()])).toEqual([]);
  });

  test("rejects unknown category", () => {
    const errors = validateActivities([
      activity({ category: "Lain" as Activity["category"] }),
    ]);
    expect(errors.some((error) => error.includes("kategori"))).toBe(true);
  });

  test("rejects invalid optional date", () => {
    const errors = validateActivities([activity({ date: "2026-13-01" })]);
    expect(errors.some((error) => error.includes("tanggal"))).toBe(true);
  });
});
