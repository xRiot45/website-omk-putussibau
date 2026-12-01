import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { ACTIVITIES } from "@/content/activities";
import { GALLERY_ALBUMS } from "@/content/gallery";
import { STOCK_IMAGES } from "@/data/stock-images";

const exists = (src: string) =>
  existsSync(join(process.cwd(), "public", src.replace(/^\//, "")));

describe("preview content", () => {
  test("has three activities and six gallery photos", () => {
    expect(ACTIVITIES.filter((item) => item.published)).toHaveLength(3);
    expect(GALLERY_ALBUMS.flatMap((album) => album.photos)).toHaveLength(6);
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
