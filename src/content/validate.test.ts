import { describe, expect, test } from "bun:test";

import type {
  Activity,
  GalleryAlbum,
  GalleryPhoto,
  NewsArticle,
  Reflection,
} from "@/content/types";
import {
  validateActivities,
  validateGallery,
  validateNewsArticles,
  validateReflections,
} from "@/content/validate";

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

function photo(overrides: Partial<GalleryPhoto> = {}): GalleryPhoto {
  return {
    id: "foto-1",
    src: "/assets/hero-kapuas-bridge.jpg",
    alt: "Foto",
    width: 700,
    height: 475,
    consent: true,
    ...overrides,
  };
}

function album(overrides: Partial<GalleryAlbum> = {}): GalleryAlbum {
  return {
    title: "Album",
    slug: "album",
    year: 2026,
    category: "Spiritualitas",
    published: true,
    photos: [photo()],
    ...overrides,
  };
}

function reflection(overrides: Partial<Reflection> = {}): Reflection {
  return {
    title: "Renungan",
    slug: "renungan",
    date: "2026-12-01",
    category: "Renungan",
    excerpt: "Ringkasan",
    author: "Penulis",
    reviewedBy: "Peninjau",
    reviewedAt: "2026-12-01",
    published: true,
    body: [{ type: "paragraph", text: "Isi." }],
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

describe("validateGallery", () => {
  test("accepts a valid published album", () => {
    expect(validateGallery([album()])).toEqual([]);
  });

  test("rejects duplicate album slug", () => {
    const errors = validateGallery([album(), album({ title: "Album kedua" })]);
    expect(errors.some((error) => error.includes("slug"))).toBe(true);
  });

  test("rejects duplicate album title", () => {
    const errors = validateGallery([album(), album({ slug: "album-kedua" })]);
    expect(errors.some((error) => error.includes("judul"))).toBe(true);
  });

  test("rejects invalid year", () => {
    const errors = validateGallery([album({ year: 1700 })]);
    expect(errors.some((error) => error.includes("tahun"))).toBe(true);
  });

  test("rejects unknown category", () => {
    const errors = validateGallery([
      album({ category: "Lain" as GalleryAlbum["category"] }),
    ]);
    expect(errors.some((error) => error.includes("kategori"))).toBe(true);
  });

  test("rejects duplicate photo id within an album", () => {
    const errors = validateGallery([
      album({
        photos: [photo(), photo({ id: "foto-1", alt: "Foto kedua" })],
      }),
    ]);
    expect(errors.some((error) => error.includes("id"))).toBe(true);
  });

  test("rejects photo without alt text", () => {
    const errors = validateGallery([album({ photos: [photo({ alt: "  " })] })]);
    expect(errors.some((error) => error.includes("alt"))).toBe(true);
  });

  test("rejects missing photo file", () => {
    const errors = validateGallery([album()], { assetExists: () => false });
    expect(errors.some((error) => error.includes("foto"))).toBe(true);
  });

  test("allows pending photo whose file is outside public", () => {
    const errors = validateGallery(
      [
        album({
          photos: [
            photo(),
            photo({
              id: "foto-2",
              src: "/images/pending.jpg",
              consent: false,
            }),
          ],
        }),
      ],
      { assetExists: (src) => src === "/assets/hero-kapuas-bridge.jpg" },
    );
    expect(errors).toEqual([]);
  });

  test("rejects published album without approved photos", () => {
    const errors = validateGallery([
      album({ photos: [photo({ consent: false })] }),
    ]);
    expect(errors.some((error) => error.includes("izin"))).toBe(true);
  });

  test("allows pending photos beside one approved photo", () => {
    const errors = validateGallery([
      album({
        photos: [
          photo(),
          photo({ id: "foto-2", alt: "Foto pending", consent: false }),
        ],
      }),
    ]);
    expect(errors).toEqual([]);
  });
});

describe("validateReflections", () => {
  test("accepts a valid published reflection", () => {
    expect(validateReflections([reflection()])).toEqual([]);
  });

  test("rejects published reflection without reviewer", () => {
    const errors = validateReflections([reflection({ reviewedBy: undefined })]);
    expect(errors.some((error) => error.includes("reviewedBy"))).toBe(true);
  });

  test("rejects published reflection without review date", () => {
    const errors = validateReflections([reflection({ reviewedAt: undefined })]);
    expect(errors.some((error) => error.includes("reviewedAt"))).toBe(true);
  });

  test("rejects invalid review date", () => {
    const errors = validateReflections([
      reflection({ reviewedAt: "2026-13-01" }),
    ]);
    expect(errors.some((error) => error.includes("reviewedAt"))).toBe(true);
  });

  test("allows a draft without review metadata", () => {
    const errors = validateReflections([
      reflection({
        published: false,
        reviewedBy: undefined,
        reviewedAt: undefined,
      }),
    ]);
    expect(errors).toEqual([]);
  });

  test("rejects duplicate reflection slug", () => {
    const errors = validateReflections([
      reflection(),
      reflection({ title: "Renungan kedua" }),
    ]);
    expect(errors.some((error) => error.includes("slug"))).toBe(true);
  });

  test("rejects unknown reflection category", () => {
    const errors = validateReflections([
      reflection({ category: "Lain" as Reflection["category"] }),
    ]);
    expect(errors.some((error) => error.includes("kategori"))).toBe(true);
  });

  test("rejects missing cover file", () => {
    const errors = validateReflections(
      [
        reflection({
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

  test("rejects empty body", () => {
    const errors = validateReflections([reflection({ body: [] })]);
    expect(errors.some((error) => error.includes("body"))).toBe(true);
  });
});
