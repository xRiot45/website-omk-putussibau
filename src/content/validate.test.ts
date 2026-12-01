import { describe, expect, test } from "bun:test";

import type { Activity, GalleryAlbum, GalleryPhoto } from "@/content/types";
import { validateActivities, validateGallery } from "@/content/validate";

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
