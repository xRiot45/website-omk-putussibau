import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { ACTIVITIES } from "@/content/activities";
import { GALLERY_ALBUMS } from "@/content/gallery";
import { PHOTO_CREDITS } from "@/data/credits";
import { STOCK_IMAGES } from "@/data/stock-images";

const exists = (src: string) =>
  existsSync(join(process.cwd(), "public", src.replace(/^\//, "")));

describe("preview content", () => {
  test("has the real gallery album", () => {
    const album = GALLERY_ALBUMS[0];
    const ids = Array.from(
      { length: 17 },
      (_, index) => `galeri-${String(index + 1).padStart(2, "0")}`,
    );

    expect(GALLERY_ALBUMS).toHaveLength(1);
    expect(album.title).toBe("Galeri Kegiatan");
    expect(album.slug).toBe("galeri-kegiatan");
    expect(album.photos).toHaveLength(17);
    expect(album.photos.map((photo) => photo.id)).toEqual(ids);
    expect(album.photos.every((photo) => photo.consent)).toBe(true);
    expect(album.photos[10]).toMatchObject({ width: 1000, height: 1500 });
    expect(album.photos[14]).toMatchObject({ width: 1000, height: 1500 });
  });

  test("has every referenced content image on disk", () => {
    const sources = [
      ...ACTIVITIES.flatMap((item) => (item.cover ? [item.cover.src] : [])),
      ...GALLERY_ALBUMS.flatMap((album) =>
        album.photos.map((photo) => photo.src),
      ),
    ];

    for (const src of sources) expect(exists(src)).toBe(true);
  });

  test("credits every stock image", () => {
    for (const image of Object.values(STOCK_IMAGES)) {
      expect(image.credit.length).toBeGreaterThan(0);
      expect(image.source.startsWith("https://")).toBe(true);
      expect(image.license.length).toBeGreaterThan(0);
    }
  });

  test("credits the OG image derivative", () => {
    const credit = PHOTO_CREDITS.find((item) => item.name === "Lookmie");

    expect(credit?.license).toBe("CC BY-SA 3.0");
    expect(credit?.source).toContain("Kapuas_Bridge_Putussibau");
    expect(exists("/assets/og-default.jpg")).toBe(true);
  });

  test("has the Saint John Berchmans portrait", () => {
    expect(exists("/assets/stock/saint-berchmans.webp")).toBe(true);
  });

  test("removes news and reflection routes and content", () => {
    for (const path of [
      "src/app/berita",
      "src/app/spiritualitas",
      "src/content/news",
      "src/content/reflections",
    ]) {
      expect(existsSync(join(process.cwd(), path))).toBe(false);
    }
  });
});
