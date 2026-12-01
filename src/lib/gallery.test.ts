import { describe, expect, test } from "bun:test";

import type { GalleryAlbum, GalleryPhoto } from "@/content/types";
import { getPublishedAlbums } from "@/lib/gallery";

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

describe("gallery queries", () => {
  test("hides drafts and pending photos", () => {
    const result = getPublishedAlbums([
      album({ title: "Draf", published: false }),
      album({
        title: "Terbit",
        photos: [
          photo(),
          photo({ id: "foto-2", alt: "Pending", consent: false }),
        ],
      }),
    ]);

    expect(result.map((item) => item.title)).toEqual(["Terbit"]);
    expect(result[0]?.photos).toHaveLength(1);
  });

  test("hides a published album with no approved photos", () => {
    const result = getPublishedAlbums([
      album({ photos: [photo({ consent: false })] }),
    ]);

    expect(result).toEqual([]);
  });

  test("sorts newest year first, then title", () => {
    const result = getPublishedAlbums([
      album({ title: "B", slug: "b", year: 2025 }),
      album({ title: "A", slug: "a", year: 2026 }),
      album({ title: "C", slug: "c", year: 2025 }),
    ]);

    expect(result.map((item) => item.title)).toEqual(["A", "B", "C"]);
  });
});
